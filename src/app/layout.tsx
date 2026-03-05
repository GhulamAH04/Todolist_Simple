import "./globals.css";
import type {Metadata} from "next";

export const metadata: Metadata = {
  title: "To-Do List (Next.js)",
  description: "Modern to-do list frontend only",
};

export default function RootLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="id">
      <body className="min-h-screen text-white antialiased bg-[#050B1B]">
        {/* Background layers */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          {/* Base gradient (navy -> deep) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#071433] via-[#050B1B] to-[#030612]" />

          {/* Aurora glow (sky + blue) */}
          <div className="absolute -top-56 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[110px]" />
          <div className="absolute top-28 left-[-220px] h-[520px] w-[520px] rounded-full bg-blue-500/16 blur-[120px]" />
          <div className="absolute bottom-[-240px] right-[-240px] h-[620px] w-[620px] rounded-full bg-sky-300/12 blur-[140px]" />

          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),rgba(0,0,0,0.55))]" />

          {/* Subtle noise (very light) */}
          <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22 x=%220%22 y=%220%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.55%22/></svg>')]" />
        </div>

        {/* Page container */}
        <div className="mx-auto max-w-6xl px-4">{children}</div>
      </body>
    </html>
  );
}
