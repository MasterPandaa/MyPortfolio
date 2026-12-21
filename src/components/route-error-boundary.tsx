import { useEffect } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { reportError } from "@/lib/error-reporting";

export function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="glass-card max-w-md rounded-2xl border p-6 sm:p-8 text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Halaman tidak ditemukan</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="glass-accent inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 py-2 text-sm font-medium text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98]"
          >
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="glass-card max-w-md rounded-2xl border p-6 sm:p-8 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Halaman ini gagal dimuat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Terjadi kesalahan. Silakan coba lagi atau kembali ke beranda.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="glass-accent inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 py-2 text-sm font-medium text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98]"
          >
            Coba lagi
          </button>
          <a
            href="/"
            className="glass-control inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 py-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            Beranda
          </a>
        </div>
      </div>
    </div>
  );
}
