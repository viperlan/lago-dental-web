"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navegacion, textos } from "@/lib/textos";

function estaActivo(ruta: string, href: string) {
  if (href === "/") return ruta === "/";
  return ruta === href || ruta.startsWith(`${href}/`);
}

export function NavEnlaces() {
  const ruta = usePathname();

  return (
    <nav aria-label={textos.navegacionPrincipal} className="w-full md:w-auto">
      <ul className="flex flex-wrap justify-between sm:justify-start sm:gap-x-1">
        {navegacion.map((item) => {
          const activo = estaActivo(ruta, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activo ? "page" : undefined}
                className={`inline-flex min-h-12 items-center rounded-input px-1.5 whitespace-nowrap sm:px-3 decoration-2 underline-offset-[8px] transition-colors hover:text-ink hover:underline active:text-accent-deep ${
                  activo
                    ? "font-semibold text-ink underline decoration-accent"
                    : "text-muted decoration-gold"
                }`}
              >
                {item.etiqueta}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
