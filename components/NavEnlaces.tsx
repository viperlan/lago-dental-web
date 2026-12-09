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
      <ul className="-mx-3 flex flex-wrap gap-x-1">
        {navegacion.map((item) => {
          const activo = estaActivo(ruta, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activo ? "page" : undefined}
                className={`inline-flex min-h-12 items-center rounded-control px-3 underline-offset-[6px] hover:underline ${
                  activo
                    ? "font-semibold text-texto underline decoration-2"
                    : "text-texto-suave"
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
