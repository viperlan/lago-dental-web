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
                className={`nav-enlace inline-flex min-h-12 items-center rounded-input px-1.5 whitespace-nowrap transition-colors hover:text-ink active:text-accent-deep sm:px-3 ${
                  activo ? "font-semibold text-ink" : "text-muted"
                }`}
              >
                {/* La línea inferior (::after) mide lo mismo que el texto. */}
                <span>{item.etiqueta}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
