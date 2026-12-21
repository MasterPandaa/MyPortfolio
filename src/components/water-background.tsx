import { useEffect, useRef, useState } from "react";
import { useTheme, type Theme } from "@/contexts/theme-context";
import { WaterSimulation } from "@/lib/water-simulation";

type RGB = [number, number, number];

interface WaterPalette {
  bg: RGB;
  accent: RGB;
  glow: RGB;
  darkFactor: number;
}

const FALLBACK_LIGHT_PALETTE: WaterPalette = {
  bg: [0.933, 0.949, 0.969],
  accent: [0.224, 0.439, 0.729],
  glow: [0.435, 0.659, 0.902],
  darkFactor: 0,
};

const FALLBACK_DARK_PALETTE: WaterPalette = {
  bg: [0.055, 0.082, 0.137],
  accent: [0.392, 0.651, 0.941],
  glow: [0.557, 0.788, 0.98],
  darkFactor: 1,
};

const VERTEX_SHADER_SRC = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vUv;

uniform sampler2D uWaterTex;
uniform vec2 uTexel;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerEnergy;
uniform float uTime;
uniform float uScroll;
uniform float uDark;

uniform vec3 uBgColor;
uniform vec3 uAccentColor;
uniform vec3 uGlowColor;

// Smooth 5-tap filtered sample eliminates grid-cell staircasing on large displays
vec4 sampleWater(vec2 uv) {
  vec4 c = texture2D(uWaterTex, uv);
  vec4 l = texture2D(uWaterTex, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture2D(uWaterTex, uv + vec2(uTexel.x, 0.0));
  vec4 u = texture2D(uWaterTex, uv - vec2(0.0, uTexel.y));
  vec4 d = texture2D(uWaterTex, uv + vec2(0.0, uTexel.y));
  return c * 0.44 + (l + r + u + d) * 0.14;
}

// Organic underwater swell for living ambient water movement
vec3 ambientWaterField(vec2 p, float t) {
  vec2 p1 = p * 2.8 + vec2(t * 0.16, -t * 0.11);
  vec2 p2 = vec2(p.x * 0.78 - p.y * 0.62, p.x * 0.62 + p.y * 0.78) * 3.9 + vec2(-t * 0.13, t * 0.17);
  vec2 p3 = vec2(p.x * 0.52 + p.y * 0.85, -p.x * 0.85 + p.y * 0.52) * 5.2 + vec2(t * 0.10, t * 0.14);

  float a1 = p1.x + sin(p1.y * 1.15 + t * 0.24);
  float a2 = p2.y + cos(p2.x * 1.10 - t * 0.21);
  float a3 = p3.x - p3.y * 0.92 + t * 0.18;

  float w1 = sin(a1);
  float w2 = sin(a2);
  float w3 = cos(a3);

  float gx = cos(a1) * 0.45 - sin(a3) * 0.22;
  float gy = cos(a2) * 0.36 + sin(a3) * 0.20;
  float swell = w1 * 0.45 + w2 * 0.35 + w3 * 0.20;

  return vec3(gx, gy, swell);
}

// Refracted sunlight/moonlight caustic web dancing on the calm pool floor
float causticWeb(vec2 p, float t) {
  vec2 q = p * 3.5;
  float s1 = abs(sin(q.x + sin(q.y * 1.12 + t * 0.30) + t * 0.15));
  float s2 = abs(sin((q.x * 0.68 - q.y * 0.73) * 1.32 + cos(q.x * 0.85 - t * 0.25) - t * 0.13));
  float s3 = abs(sin((q.x * 0.38 + q.y * 0.92) * 1.58 + sin(q.y * 0.75 + t * 0.22)));

  float ridge1 = pow(max(1.0 - s1, 0.0001), 3.4);
  float ridge2 = pow(max(1.0 - s2, 0.0001), 3.4);
  float ridge3 = pow(max(1.0 - s3, 0.0001), 3.0);

  return clamp(ridge1 * 0.46 + ridge2 * 0.38 + ridge3 * 0.28, 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 aspectUv = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Sample interactive wave heightfield
  vec4 w = sampleWater(uv);
  float waveHeight = (w.r - 0.5) * 2.0;
  vec2 waveSlope = (w.gb - 0.5) * 2.0;
  float waveEnergy = w.a;

  // Blend organic ambient swell so the water breathes smoothly even at rest
  vec2 scrolledUv = aspectUv + vec2(0.0, uScroll * 0.0002);
  vec3 amb = ambientWaterField(scrolledUv, uTime);
  vec2 totalSlope = waveSlope * 1.35 + amb.xy * 0.125;

  // Surface normal and Blinn-Phong water specular lighting
  vec3 normal = normalize(vec3(totalSlope.x * 1.9, totalSlope.y * 1.9, 1.0));
  vec3 lightDir = normalize(vec3(-0.36, -0.44, 0.82));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);

  float spec = pow(max(dot(normal, halfVec), 0.0001), mix(30.0, 40.0, uDark));
  float broadSheen = pow(max(dot(normal, halfVec), 0.0001), 6.5);
  float diffuse = dot(normal, lightDir);

  // Real-time caustic refraction bent by mouse ripples + subtle chromatic dispersion
  vec2 refractUv = scrolledUv + totalSlope * 0.115;
  float cR = causticWeb(refractUv + waveSlope * 0.011, uTime);
  float cG = causticWeb(refractUv, uTime);
  float cB = causticWeb(refractUv - waveSlope * 0.011, uTime);
  vec3 caustics = vec3(cR, cG, cB);

  // Soft radial focus framing
  float radialDist = length(uv - 0.5);
  float centerMask = 1.0 - smoothstep(0.18, 0.84, radialDist);

  // Silky liquid aura following the cursor
  vec2 ptrDelta = vec2((uv.x - uPointer.x) * aspect, uv.y - uPointer.y);
  float ptrGlow = exp(-dot(ptrDelta, ptrDelta) * 10.5) * (0.32 + uPointerEnergy * 0.68);

  // Compose base surface calibrated to Navy Trust palette
  vec3 color = uBgColor;

  // 1. Subtle underwater depth swell
  float swellMask = smoothstep(-0.6, 0.85, amb.z);
  color = mix(color, uAccentColor, swellMask * mix(0.042, 0.095, uDark) * (0.45 + 0.55 * centerMask));

  // 2. Refracted caustic light filaments dancing beneath the surface
  float causticBoost = 0.78 + waveEnergy * 1.15 + ptrGlow * 0.65;
  vec3 causticColor = mix(uAccentColor, uGlowColor, mix(0.32, 0.65, uDark));
  vec3 darkCaustics = caustics * causticColor * 0.19 * causticBoost * (0.42 + 0.58 * centerMask);
  color += darkCaustics * uDark;

  // In light mode, tint caustics gently toward cerulean-sky so they stay crisp without washing out
  vec3 lightCausticTint = mix(uBgColor, uAccentColor, 0.28);
  float lightCausticAlpha = (cG * 0.65 + (cR + cB) * 0.175) * (1.0 - uDark) * 0.26 * (0.6 + waveEnergy * 0.85) * (0.45 + 0.55 * centerMask);
  color = mix(color, lightCausticTint, clamp(lightCausticAlpha, 0.0, 0.34));

  // 3. Soft cursor liquid illumination
  color = mix(color, uGlowColor, ptrGlow * mix(0.075, 0.14, uDark));

  // 4. Water trough shading & crest lift (3D liquid curvature on every ripple)
  vec3 troughColor = mix(uBgColor * vec3(0.885, 0.922, 0.98), uBgColor * 0.60, uDark);
  vec3 crestColor = mix(vec3(0.99, 0.995, 1.0), uGlowColor, uDark);

  float troughMask = clamp(-diffuse * 0.16 + max(-waveHeight, 0.0) * 0.42, 0.0, 0.58);
  color = mix(color, troughColor, troughMask * mix(0.55, 0.76, uDark));

  float crestMask = clamp(broadSheen * 0.16 * (0.28 + waveEnergy) + max(waveHeight, 0.0) * 0.28, 0.0, 0.62);
  color = mix(color, mix(uAccentColor, crestColor, 0.62), crestMask * mix(0.46, 0.64, uDark));

  // 5. Crisp watery specular highlights on ripple ridges
  float specIntensity = spec * (0.14 + waveEnergy * 0.86) * mix(0.45, 0.62, uDark);
  vec3 specColor = mix(vec3(0.992, 0.996, 1.0), uGlowColor * 1.22, uDark);
  color += specColor * specIntensity;

  // 6. Soft outer vignette back to exact --background for seamless framing
  float edgeVignette = smoothstep(0.48, 0.96, radialDist);
  color = mix(color, uBgColor, edgeVignette * 0.48);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

function probeCssColor(ctx: CanvasRenderingContext2D, cssValue: string, fallback: RGB): RGB {
  if (!cssValue) return fallback;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "rgba(0, 0, 0, 0)";
  ctx.fillStyle = cssValue;
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  if (data[3] === 0) return fallback;
  return [data[0] / 255, data[1] / 255, data[2] / 255];
}

function readThemePalette(theme: Theme): WaterPalette {
  const fallback = theme === "dark" ? FALLBACK_DARK_PALETTE : FALLBACK_LIGHT_PALETTE;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return fallback;
  }

  try {
    const probeCanvas = document.createElement("canvas");
    probeCanvas.width = 1;
    probeCanvas.height = 1;
    const ctx = probeCanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return fallback;

    const styles = window.getComputedStyle(document.documentElement);
    const bg = probeCssColor(ctx, styles.getPropertyValue("--background").trim(), fallback.bg);
    const accent = probeCssColor(
      ctx,
      styles.getPropertyValue("--accent-blue").trim(),
      fallback.accent,
    );
    const glow = probeCssColor(ctx, styles.getPropertyValue("--accent-glow").trim(), fallback.glow);

    return {
      bg,
      accent,
      glow,
      darkFactor: theme === "dark" ? 1 : 0,
    };
  } catch {
    return fallback;
  }
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vsSource: string,
  fsSource: string,
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(out: RGB, target: RGB, t: number): void {
  out[0] = lerp(out[0], target[0], t);
  out[1] = lerp(out[1], target[1], t);
  out[2] = lerp(out[2], target[2], t);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Software Canvas 2D renderer used automatically when WebGL is unavailable or blocked.
 * Shades the exact same WaterSimulation heightfield into a tiny offscreen ImageData
 * (~9.5k pixels, <0.4ms/frame) and upscales smoothly with bilinear filtering.
 */
function drawWaterCanvas2D(
  sim: WaterSimulation,
  offscreenCtx: CanvasRenderingContext2D,
  imageData: ImageData,
  displayCtx: CanvasRenderingContext2D,
  displayW: number,
  displayH: number,
  palette: WaterPalette,
  pointerX: number,
  pointerY: number,
  pointerEnergy: number,
  elapsedTime: number,
  scrollY: number,
): void {
  const { cols, rows, textureData } = sim;
  const out = imageData.data;
  const dark = palette.darkFactor;
  const aspect = displayW / Math.max(displayH, 1);

  const bgR = palette.bg[0];
  const bgG = palette.bg[1];
  const bgB = palette.bg[2];
  const acR = palette.accent[0];
  const acG = palette.accent[1];
  const acB = palette.accent[2];
  const glR = palette.glow[0];
  const glG = palette.glow[1];
  const glB = palette.glow[2];

  const invCols = 1 / Math.max(cols - 1, 1);
  const invRows = 1 / Math.max(rows - 1, 1);
  const scrollShift = scrollY * 0.0002;

  for (let y = 0; y < rows; y++) {
    const v = y * invRows;
    const ay = v - 0.5 + scrollShift;
    const py = v - pointerY;
    const rowOff = y * cols;

    for (let x = 0; x < cols; x++) {
      const u = x * invCols;
      const ax = (u - 0.5) * aspect;
      const p = (rowOff + x) * 4;

      const waveH = (textureData[p] / 255 - 0.5) * 2;
      const slopeX = (textureData[p + 1] / 255 - 0.5) * 2;
      const slopeY = (textureData[p + 2] / 255 - 0.5) * 2;
      const energy = textureData[p + 3] / 255;

      // Analytical underwater caustic web bent by interactive wave slopes
      const rx = (ax + slopeX * 0.115) * 3.4;
      const ry = (ay + slopeY * 0.115) * 3.4;
      const s1 = Math.abs(
        Math.sin(rx + Math.sin(ry * 1.1 + elapsedTime * 0.3) + elapsedTime * 0.14),
      );
      const s2 = Math.abs(
        Math.sin(
          (rx * 0.68 - ry * 0.73) * 1.3 +
            Math.cos(rx * 0.85 - elapsedTime * 0.24) -
            elapsedTime * 0.12,
        ),
      );
      const r1 = 1 - s1;
      const r2 = 1 - s2;
      const caustic = clamp01(r1 * r1 * r1 * 0.54 + r2 * r2 * r2 * 0.46);

      // Blinn-Phong specular along wave slopes
      const nx = slopeX * 1.9;
      const ny = slopeY * 1.9;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + 1);
      const ndh = Math.max(0, (nx * -0.2 + ny * -0.25 + 0.95) * invLen);
      const specBase = ndh * ndh * ndh * ndh;
      const spec = specBase * specBase * specBase * (0.14 + energy * 0.86) * lerp(0.45, 0.62, dark);

      // Cursor soft water illumination
      const px = (u - pointerX) * aspect;
      const ptrGlow = Math.exp(-(px * px + py * py) * 10.5) * (0.32 + pointerEnergy * 0.68);

      const radial = Math.hypot(u - 0.5, v - 0.5);
      const centerMask = clamp01(1 - (radial - 0.18) / 0.66);

      let r = bgR;
      let g = bgG;
      let b = bgB;

      // Caustic tint
      const causticMix =
        caustic *
        lerp(0.18, 0.22, dark) *
        (0.65 + energy * 0.9 + ptrGlow * 0.5) *
        (0.42 + 0.58 * centerMask);
      const targetR = lerp(acR, glR, dark * 0.6);
      const targetG = lerp(acG, glG, dark * 0.6);
      const targetB = lerp(acB, glB, dark * 0.6);
      r = lerp(r, targetR, clamp01(causticMix));
      g = lerp(g, targetG, clamp01(causticMix));
      b = lerp(b, targetB, clamp01(causticMix));

      // Cursor glow
      const glowMix = ptrGlow * lerp(0.075, 0.14, dark);
      r = lerp(r, glR, glowMix);
      g = lerp(g, glG, glowMix);
      b = lerp(b, glB, glowMix);

      // Ripple trough & crest depth
      if (waveH < 0) {
        const tm = clamp01(-waveH * 0.42) * lerp(0.45, 0.68, dark);
        r = lerp(r, bgR * lerp(0.88, 0.6, dark), tm);
        g = lerp(g, bgG * lerp(0.92, 0.62, dark), tm);
        b = lerp(b, bgB * lerp(0.98, 0.68, dark), tm);
      } else {
        const cm = clamp01(waveH * 0.32) * lerp(0.42, 0.62, dark);
        r = lerp(r, lerp(0.99, glR, dark), cm);
        g = lerp(g, lerp(0.995, glG, dark), cm);
        b = lerp(b, lerp(1.0, glB, dark), cm);
      }

      // Specular highlight
      r += lerp(0.99, glR * 1.2, dark) * spec;
      g += lerp(0.995, glG * 1.2, dark) * spec;
      b += lerp(1.0, glB * 1.2, dark) * spec;

      out[p] = Math.round(clamp01(r) * 255);
      out[p + 1] = Math.round(clamp01(g) * 255);
      out[p + 2] = Math.round(clamp01(b) * 255);
      out[p + 3] = 255;
    }
  }

  offscreenCtx.putImageData(imageData, 0, 0);
  displayCtx.imageSmoothingEnabled = true;
  displayCtx.imageSmoothingQuality = "high";
  displayCtx.drawImage(offscreenCtx.canvas, 0, 0, displayW, displayH);
}

export function WaterBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPaletteRef = useRef<WaterPalette>(
    theme === "dark" ? FALLBACK_DARK_PALETTE : FALLBACK_LIGHT_PALETTE,
  );
  const reducedMotionRef = useRef(false);
  const [engine, setEngine] = useState<"webgl" | "2d">("webgl");
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextRevision, setContextRevision] = useState(0);

  // Track prefers-reduced-motion dynamically: slow ambient motion gently while keeping silky pointer ripples
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sync live Navy Trust OKLCH palette whenever theme toggles
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      targetPaletteRef.current = readThemePalette(theme);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cssWidth = Math.max(1, window.innerWidth);
    let cssHeight = Math.max(1, window.innerHeight);

    const sim = new WaterSimulation(cssWidth, cssHeight, {
      maxResolution: 132,
      waveSpeedSq: 0.4,
      damping: 0.985,
    });

    // Try hardware-accelerated WebGL first; seamlessly fall back to smooth Canvas 2D if unavailable
    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vertexBuffer: WebGLBuffer | null = null;
    let waterTexture: WebGLTexture | null = null;

    let uTexel: WebGLUniformLocation | null = null;
    let uResolution: WebGLUniformLocation | null = null;
    let uPointer: WebGLUniformLocation | null = null;
    let uPointerEnergy: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uDark: WebGLUniformLocation | null = null;
    let uBgColor: WebGLUniformLocation | null = null;
    let uAccentColor: WebGLUniformLocation | null = null;
    let uGlowColor: WebGLUniformLocation | null = null;

    let ctx2d: CanvasRenderingContext2D | null = null;
    let offscreenCanvas: HTMLCanvasElement | null = null;
    let offscreenCtx: CanvasRenderingContext2D | null = null;
    let offscreenImageData: ImageData | null = null;

    if (engine === "webgl") {
      try {
        gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: false,
          powerPreference: "low-power",
        });
      } catch {
        gl = null;
      }

      if (gl) {
        program = createProgram(gl, VERTEX_SHADER_SRC, FRAGMENT_SHADER_SRC);
        if (!program) {
          gl = null;
        }
      }

      if (!gl || !program) {
        // Mount a fresh <canvas key="2d"> (HTML5 spec forbids getting 2d on a webgl-tainted canvas)
        setEngine("2d");
        return;
      }

      gl.useProgram(program);

      vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const aPosition = gl.getAttribLocation(program, "aPosition");
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

      const uWaterTex = gl.getUniformLocation(program, "uWaterTex");
      uTexel = gl.getUniformLocation(program, "uTexel");
      uResolution = gl.getUniformLocation(program, "uResolution");
      uPointer = gl.getUniformLocation(program, "uPointer");
      uPointerEnergy = gl.getUniformLocation(program, "uPointerEnergy");
      uTime = gl.getUniformLocation(program, "uTime");
      uScroll = gl.getUniformLocation(program, "uScroll");
      uDark = gl.getUniformLocation(program, "uDark");
      uBgColor = gl.getUniformLocation(program, "uBgColor");
      uAccentColor = gl.getUniformLocation(program, "uAccentColor");
      uGlowColor = gl.getUniformLocation(program, "uGlowColor");

      waterTexture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, waterTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(uWaterTex, 0);
    } else {
      ctx2d = canvas.getContext("2d", { alpha: false });
      if (!ctx2d) {
        setCanvasReady(false);
        return;
      }
      offscreenCanvas = document.createElement("canvas");
      offscreenCanvas.width = sim.cols;
      offscreenCanvas.height = sim.rows;
      offscreenCtx = offscreenCanvas.getContext("2d");
      if (!offscreenCtx) {
        setCanvasReady(false);
        return;
      }
      offscreenImageData = offscreenCtx.createImageData(sim.cols, sim.rows);
    }

    const uploadWebGLTextureFull = () => {
      if (!gl || !waterTexture) return;
      gl.bindTexture(gl.TEXTURE_2D, waterTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        sim.cols,
        sim.rows,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        sim.textureData,
      );
      gl.uniform2f(uTexel, 1 / sim.cols, 1 / sim.rows);
    };

    const syncViewportSize = () => {
      cssWidth = Math.max(1, window.innerWidth);
      cssHeight = Math.max(1, window.innerHeight);
      // Cap DPR at 1.5 (WebGL) or 1.0 (Canvas 2D fallback) to stay feather-light
      const dpr = gl ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
      const pixelW = Math.round(cssWidth * dpr);
      const pixelH = Math.round(cssHeight * dpr);

      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }

      const resized = sim.resize(cssWidth, cssHeight);

      if (gl) {
        gl.viewport(0, 0, pixelW, pixelH);
        gl.uniform2f(uResolution, cssWidth, cssHeight);
        if (resized) uploadWebGLTextureFull();
      } else if (resized && offscreenCanvas && offscreenCtx) {
        offscreenCanvas.width = sim.cols;
        offscreenCanvas.height = sim.rows;
        offscreenImageData = offscreenCtx.createImageData(sim.cols, sim.rows);
      }
    };

    if (gl) uploadWebGLTextureFull();
    syncViewportSize();

    // Initialize smoothed palette immediately to active theme (no initial flash)
    const initialPalette = readThemePalette(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
    targetPaletteRef.current = initialPalette;
    const currentPalette: WaterPalette = {
      bg: [...initialPalette.bg],
      accent: [...initialPalette.accent],
      glow: [...initialPalette.glow],
      darkFactor: initialPalette.darkFactor,
    };

    let targetPointerX = 0.5;
    let targetPointerY = 0.45;
    let smoothPointerX = 0.5;
    let smoothPointerY = 0.45;
    let pointerEnergy = 0;
    let targetScroll = window.scrollY;
    let smoothScroll = targetScroll;

    const handlePointerMove = (event: PointerEvent) => {
      if (cssWidth <= 0 || cssHeight <= 0) return;
      const nx = event.clientX / cssWidth;
      const ny = event.clientY / cssHeight;
      targetPointerX = nx;
      targetPointerY = ny;
      pointerEnergy = Math.min(1, pointerEnergy + 0.32);
      sim.movePointer(nx, ny, reducedMotionRef.current);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (cssWidth <= 0 || cssHeight <= 0) return;
      const nx = event.clientX / cssWidth;
      const ny = event.clientY / cssHeight;
      targetPointerX = nx;
      targetPointerY = ny;
      pointerEnergy = 1;
      sim.addDrop(nx, ny, reducedMotionRef.current ? 0.45 : 0.68, 3.8);
    };

    const handlePointerLeave = () => {
      sim.resetPointer();
    };

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };

    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsedTime = 0;
    let isContextLost = false;
    let isDisposed = false;

    const renderFrame = (now: number) => {
      if (isDisposed || isContextLost || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(Math.max((now - lastTimestamp) * 0.001, 0), 0.05);
      lastTimestamp = now;
      const gentle = reducedMotionRef.current;
      elapsedTime += dt * (gentle ? 0.45 : 1);

      sim.update(dt, gentle);

      // Frame-rate independent exponential smoothing
      const pointerLerp = 1 - Math.exp(-dt * 10);
      smoothPointerX = lerp(smoothPointerX, targetPointerX, pointerLerp);
      smoothPointerY = lerp(smoothPointerY, targetPointerY, pointerLerp);
      pointerEnergy *= Math.exp(-dt * 1.75);

      const scrollLerp = 1 - Math.exp(-dt * 10);
      smoothScroll = lerp(smoothScroll, targetScroll, scrollLerp);

      const paletteLerp = 1 - Math.exp(-dt * 8.5);
      const target = targetPaletteRef.current;
      lerpRgb(currentPalette.bg, target.bg, paletteLerp);
      lerpRgb(currentPalette.accent, target.accent, paletteLerp);
      lerpRgb(currentPalette.glow, target.glow, paletteLerp);
      currentPalette.darkFactor = lerp(currentPalette.darkFactor, target.darkFactor, paletteLerp);

      if (gl && waterTexture) {
        gl.bindTexture(gl.TEXTURE_2D, waterTexture);
        gl.texSubImage2D(
          gl.TEXTURE_2D,
          0,
          0,
          0,
          sim.cols,
          sim.rows,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          sim.textureData,
        );

        gl.uniform2f(uPointer, smoothPointerX, smoothPointerY);
        gl.uniform1f(uPointerEnergy, pointerEnergy);
        gl.uniform1f(uTime, elapsedTime);
        gl.uniform1f(uScroll, smoothScroll);
        gl.uniform1f(uDark, currentPalette.darkFactor);
        gl.uniform3fv(uBgColor, currentPalette.bg);
        gl.uniform3fv(uAccentColor, currentPalette.accent);
        gl.uniform3fv(uGlowColor, currentPalette.glow);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (ctx2d && offscreenCtx && offscreenImageData) {
        drawWaterCanvas2D(
          sim,
          offscreenCtx,
          offscreenImageData,
          ctx2d,
          canvas.width,
          canvas.height,
          currentPalette,
          smoothPointerX,
          smoothPointerY,
          pointerEnergy,
          elapsedTime,
          smoothScroll,
        );
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (isDisposed || isContextLost || document.hidden) return;
      if (rafId !== 0) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      stopLoop();
      setCanvasReady(false);
    };

    const handleContextRestored = () => {
      setContextRevision((rev) => rev + 1);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handlePointerLeave, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncViewportSize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    // Draw initial frame synchronously so first paint is never empty, then reveal canvas
    renderFrame(performance.now());
    setCanvasReady(true);

    return () => {
      isDisposed = true;
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncViewportSize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);

      if (gl && !isContextLost) {
        if (waterTexture) gl.deleteTexture(waterTexture);
        if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [engine, contextRevision]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-background"
    >
      {/* Instant SSR calm water depth fallback */}
      <div className="water-surface-fallback" />

      {/* Interactive GPU/2D liquid surface */}
      <canvas
        key={engine}
        ref={canvasRef}
        data-water-engine={engine}
        className={`absolute inset-0 block h-full w-full transition-opacity duration-500 ease-out ${
          canvasReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle paper-grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.012] dark:opacity-[0.022] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
