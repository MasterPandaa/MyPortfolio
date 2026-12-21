/**
 * Lightweight 2D damped wave heightfield simulation for interactive water surfaces.
 *
 * Uses an isotropic 8-neighbor Laplacian on pre-allocated Float32Arrays (~150 KB RAM,
 * zero per-frame allocations) with fixed-timestep integration so wave speed is
 * identical across 60Hz, 120Hz, and 144Hz displays.
 */

export interface WaterSimOptions {
  /** Maximum grid dimension along the longest viewport axis (default: 136). */
  maxResolution?: number;
  /** Wave propagation speed squared (stable <= 0.48, default: 0.40). */
  waveSpeedSq?: number;
  /** Per-step velocity/amplitude damping (0.97–0.992, default: 0.984). */
  damping?: number;
  /** Width of absorbing border in grid cells (default: 4). */
  borderMargin?: number;
}

export class WaterSimulation {
  public cols = 1;
  public rows = 1;
  public textureData = new Uint8Array(4);

  private prev = new Float32Array(1);
  private curr = new Float32Array(1);
  private next = new Float32Array(1);

  private readonly maxResolution: number;
  private readonly waveSpeedSq: number;
  private readonly damping: number;
  private readonly borderMargin: number;

  private accumulator = 0;
  private readonly fixedStep = 1 / 60;

  private lastPointerX: number | null = null;
  private lastPointerY: number | null = null;
  private idleSeconds = 0;
  private nextAmbientDropIn = 1.4;
  private ambientPhase = 0;

  constructor(viewportWidth: number, viewportHeight: number, options: WaterSimOptions = {}) {
    this.maxResolution = options.maxResolution ?? 136;
    this.waveSpeedSq = options.waveSpeedSq ?? 0.4;
    this.damping = options.damping ?? 0.984;
    this.borderMargin = options.borderMargin ?? 4;
    this.resize(viewportWidth, viewportHeight);
  }

  /** Resize simulation grid to match viewport aspect ratio while keeping cell count bounded. */
  public resize(viewportWidth: number, viewportHeight: number): boolean {
    const safeW = Math.max(1, viewportWidth);
    const safeH = Math.max(1, viewportHeight);
    const aspect = safeW / safeH;

    let nextCols: number;
    let nextRows: number;
    if (aspect >= 1) {
      nextCols = this.maxResolution;
      nextRows = Math.max(48, Math.round(this.maxResolution / aspect));
    } else {
      nextRows = this.maxResolution;
      nextCols = Math.max(48, Math.round(this.maxResolution * aspect));
    }

    if (nextCols === this.cols && nextRows === this.rows) {
      return false;
    }

    this.cols = nextCols;
    this.rows = nextRows;

    const total = nextCols * nextRows;
    this.prev = new Float32Array(total);
    this.curr = new Float32Array(total);
    this.next = new Float32Array(total);
    this.textureData = new Uint8Array(total * 4);
    this.lastPointerX = null;
    this.lastPointerY = null;

    // Seed two gentle initial ripples so the surface feels alive immediately on mount
    this.addDrop(0.58, 0.38, 0.34, 3.6);
    this.addDrop(0.32, 0.66, 0.24, 3.1);
    return true;
  }

  /** Reset pointer trail (e.g., when pointer leaves viewport). */
  public resetPointer(): void {
    this.lastPointerX = null;
    this.lastPointerY = null;
  }

  /**
   * Inject a continuous silky wake along the pointer path in normalized coordinates [0..1].
   * Interpolates substeps so rapid cursor sweeps produce smooth water wakes rather than dots.
   */
  public movePointer(nx: number, ny: number, gentle = false): void {
    const cx = clamp01(nx);
    const cy = clamp01(ny);
    this.idleSeconds = 0;

    const scale = gentle ? 0.72 : 1;

    if (this.lastPointerX === null || this.lastPointerY === null) {
      this.lastPointerX = cx;
      this.lastPointerY = cy;
      this.addDrop(cx, cy, 0.28 * scale, 2.8);
      return;
    }

    const dx = cx - this.lastPointerX;
    const dy = cy - this.lastPointerY;
    const dist = Math.hypot(dx, dy);

    // Ignore micro-jitter smaller than 0.08% of viewport
    if (dist < 0.0008) return;

    const gridDist = Math.hypot(dx * this.cols, dy * this.rows);
    const steps = Math.min(14, Math.max(1, Math.ceil(gridDist * 0.85)));

    // Scale impulse smoothly with speed (capped so violent shakes stay silky & refined)
    const speedFactor = Math.min(1, dist * 16);
    const strength = ((0.2 + speedFactor * 0.34) * scale) / Math.sqrt(steps);
    const radius = 2.5 + speedFactor * 1.15;

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const sx = this.lastPointerX + dx * t;
      const sy = this.lastPointerY + dy * t;
      this.addDrop(sx, sy, strength, radius);
    }

    this.lastPointerX = cx;
    this.lastPointerY = cy;
  }

  /** Inject a crisp concentric droplet ripple (for clicks, taps, or ambient life). */
  public addDrop(nx: number, ny: number, strength = 0.55, radius = 3.2): void {
    const gx = clamp01(nx) * (this.cols - 1);
    const gy = clamp01(ny) * (this.rows - 1);

    const r = Math.max(1.2, radius);
    const rCeil = Math.ceil(r * 2.1);
    const minX = Math.max(1, Math.floor(gx - rCeil));
    const maxX = Math.min(this.cols - 2, Math.ceil(gx + rCeil));
    const minY = Math.max(1, Math.floor(gy - rCeil));
    const maxY = Math.min(this.rows - 2, Math.ceil(gy + rCeil));
    const invTwoSigmaSq = 1 / (2 * (r * 0.62) * (r * 0.62));

    for (let y = minY; y <= maxY; y++) {
      const dy = y - gy;
      const dySq = dy * dy;
      const rowOffset = y * this.cols;

      for (let x = minX; x <= maxX; x++) {
        const dx = x - gx;
        const distSq = dx * dx + dySq;
        const falloff = Math.exp(-distSq * invTwoSigmaSq);
        if (falloff > 0.005) {
          const idx = rowOffset + x;
          this.curr[idx] = clamp(this.curr[idx] - strength * falloff, -1.35, 1.35);
        }
      }
    }
  }

  /** Advance simulation by deltaSeconds (clamped) and pack height + normals into textureData. */
  public update(deltaSeconds: number, gentle = false): void {
    const dt = Math.min(Math.max(deltaSeconds, 0), 0.05);
    this.accumulator += dt;
    this.idleSeconds += dt;
    this.ambientPhase += dt * (gentle ? 0.55 : 1);

    // Gentle living water drops when idle so the surface never looks frozen
    this.nextAmbientDropIn -= dt;
    if (this.nextAmbientDropIn <= 0) {
      const ax = 0.16 + (Math.sin(this.ambientPhase * 1.73) * 0.5 + 0.5) * 0.68;
      const ay = 0.16 + (Math.cos(this.ambientPhase * 1.19 + 0.8) * 0.5 + 0.5) * 0.68;
      const gentleStrength = gentle ? 0.16 : this.idleSeconds > 1.2 ? 0.28 : 0.16;
      this.addDrop(ax, ay, gentleStrength, 3.3);
      this.nextAmbientDropIn =
        (gentle ? 4.2 : 2.3) + (Math.sin(this.ambientPhase * 0.91) * 0.5 + 0.5) * 1.8;
    }

    // Cap to 2 physics substeps per frame to prevent spiral-of-death on background wake
    let steps = 0;
    while (this.accumulator >= this.fixedStep && steps < 2) {
      this.stepPhysics();
      this.accumulator -= this.fixedStep;
      steps++;
    }
    if (this.accumulator > this.fixedStep) {
      this.accumulator = 0;
    }

    this.packTexture();
  }

  private stepPhysics(): void {
    const { cols, rows, prev, curr, next, waveSpeedSq, damping, borderMargin } = this;

    for (let y = 1; y < rows - 1; y++) {
      const row = y * cols;
      const up = row - cols;
      const down = row + cols;

      // Soft absorbing edge damping near top/bottom borders
      const edgeY = Math.min(y, rows - 1 - y);
      const dampY = edgeY < borderMargin ? 0.92 + (edgeY / borderMargin) * 0.08 : 1.0;

      for (let x = 1; x < cols - 1; x++) {
        const i = row + x;
        const c = curr[i];

        // Isotropic 8-neighbor Laplacian eliminates diamond-grid ripple artifacts
        const cardinals = curr[i - 1] + curr[i + 1] + curr[up + x] + curr[down + x];
        const diagonals =
          curr[up + x - 1] + curr[up + x + 1] + curr[down + x - 1] + curr[down + x + 1];
        const laplacian = cardinals * 0.2 + diagonals * 0.05 - c;

        const edgeX = Math.min(x, cols - 1 - x);
        const dampX = edgeX < borderMargin ? 0.92 + (edgeX / borderMargin) * 0.08 : 1.0;

        let value = (2 * c - prev[i] + waveSpeedSq * laplacian) * damping * dampX * dampY;
        if (value > 1.5) value = 1.5;
        else if (value < -1.5) value = -1.5;

        next[i] = value;
      }
    }

    // Rotate buffers without allocating
    this.prev = curr;
    this.curr = next;
    this.next = prev;
  }

  /**
   * Pack height (R), slope dH/dx (G), slope dH/dy (B), and energy (A) into RGBA8 textureData.
   */
  private packTexture(): void {
    const { cols, rows, curr, textureData } = this;

    for (let y = 0; y < rows; y++) {
      const yPrev = y > 0 ? y - 1 : 0;
      const yNext = y < rows - 1 ? y + 1 : rows - 1;
      const row = y * cols;
      const upRow = yPrev * cols;
      const downRow = yNext * cols;

      for (let x = 0; x < cols; x++) {
        const xPrev = x > 0 ? x - 1 : 0;
        const xNext = x < cols - 1 ? x + 1 : cols - 1;
        const i = row + x;

        const h = curr[i];
        const dx = (curr[row + xNext] - curr[row + xPrev]) * 0.5;
        const dy = (curr[downRow + x] - curr[upRow + x]) * 0.5;
        const energy = Math.min(1, Math.abs(h) * 1.15 + Math.hypot(dx, dy) * 2.1);

        const p = i * 4;
        textureData[p] = encodeSigned(h, 0.9);
        textureData[p + 1] = encodeSigned(dx, 0.45);
        textureData[p + 2] = encodeSigned(dy, 0.45);
        textureData[p + 3] = Math.round(energy * 255);
      }
    }
  }
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function encodeSigned(value: number, range: number): number {
  const normalized = value / range;
  const clamped = normalized < -1 ? -1 : normalized > 1 ? 1 : normalized;
  return Math.round((clamped * 0.5 + 0.5) * 255);
}
