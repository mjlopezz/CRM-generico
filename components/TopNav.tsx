"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const ENLACES = [
  { href: "/", etiqueta: "Dashboard" },
  { href: "/leads", etiqueta: "Leads" },
  { href: "/oportunidades", etiqueta: "Oportunidades" },
  { href: "/etiquetas", etiqueta: "Etiquetas" },
];

export default function TopNav() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-display-sm text-ink"
          onClick={() => setAbierto(false)}
        >
          CRM de leads
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {ENLACES.map((enlace) => {
            const activo =
              enlace.href === "/"
                ? pathname === "/"
                : pathname.startsWith(enlace.href);
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={`text-nav-link transition-colors ${
                  activo ? "text-ink" : "text-body hover:text-ink"
                }`}
              >
                {enlace.etiqueta}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-hairline-strong md:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
        >
          <span className="sr-only">Menú</span>
          <div className="flex flex-col gap-1.5">
            <span className="h-px w-5 bg-ink" />
            <span className="h-px w-5 bg-ink" />
            <span className="h-px w-5 bg-ink" />
          </div>
        </button>
      </div>

      {abierto && (
        <nav className="flex flex-col gap-1 border-t border-hairline px-4 pb-4 md:hidden">
          {ENLACES.map((enlace) => {
            const activo =
              enlace.href === "/"
                ? pathname === "/"
                : pathname.startsWith(enlace.href);
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                onClick={() => setAbierto(false)}
                className={`rounded-md px-2 py-3 text-nav-link ${
                  activo ? "text-ink" : "text-body"
                }`}
              >
                {enlace.etiqueta}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
