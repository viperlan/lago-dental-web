// Servicios del consultorio.
// Las explicaciones son BORRADORES: cada una lleva revisado: false hasta que un
// odontólogo del consultorio la valide. Antes de publicar, todas deben estar en true.
// No incluir precios, duraciones, promesas de resultados ni menciones de dolor.

export type Explicacion = {
  queEs: string;
  paraQueSirve: string;
  procedimiento: string;
  cuandoConsultar: string;
};

export type Servicio = {
  slug: string;
  nombre: string;
  especialidad: string;
  resumen: string;
  /** null mientras el consultorio no entregue el servicio. */
  explicacion: Explicacion | null;
  /** Se muestra en la página de inicio. */
  destacado: boolean;
  /** true solo cuando un odontólogo del consultorio validó el texto. */
  revisado: boolean;
};

export const servicios: Servicio[] = [
  {
    slug: "endodoncia",
    nombre: "Endodoncia",
    especialidad: "Endodoncia",
    resumen:
      "Tratamiento del interior del diente que busca conservarlo cuando la pulpa está afectada.",
    explicacion: {
      queEs:
        "La endodoncia es un tratamiento que se realiza en el interior del diente, en la parte llamada pulpa, donde se encuentran el nervio y los vasos sanguíneos. Se la conoce también como “tratamiento de conducto”.",
      paraQueSirve:
        "Se indica cuando la pulpa está inflamada o infectada, por ejemplo por una caries profunda, una fractura o un golpe. Su objetivo es tratar el interior del diente para intentar conservarlo en lugar de extraerlo.",
      procedimiento:
        "En términos generales, el odontólogo aplica anestesia local, accede al interior del diente, limpia y desinfecta los conductos y luego los rellena y sella. Después, el diente suele necesitar una restauración para protegerlo. Los pasos concretos dependen de cada caso.",
      cuandoConsultar:
        "Conviene consultar si nota sensibilidad que se prolonga después de comer o beber algo frío o caliente, hinchazón en la encía cerca de un diente, un diente que cambió de color, o si sufrió un golpe en la boca. Estas señales pueden tener distintas causas: el odontólogo evalúa cada caso y le indicará si este tratamiento es adecuado para usted.",
    },
    destacado: true,
    revisado: false,
  },
  {
    slug: "ortodoncia",
    nombre: "Ortodoncia",
    especialidad: "Ortodoncia",
    resumen: "Corrección de la posición de los dientes y de la mordida.",
    explicacion: {
      queEs:
        "La ortodoncia es el área de la odontología que se ocupa de la posición de los dientes y de la relación entre los maxilares, es decir, de cómo encajan los dientes de arriba con los de abajo.",
      paraQueSirve:
        "Busca corregir dientes apiñados, separados o mal alineados, y problemas de mordida. Una mejor posición de los dientes puede facilitar su limpieza y la masticación.",
      procedimiento:
        "Primero se hace una valoración, que puede incluir fotografías, radiografías o modelos de los dientes. Con esa información, el odontólogo propone un plan de tratamiento. Según el caso, se usan aparatos fijos (brackets) o removibles, que se revisan en controles periódicos. Al terminar, suele indicarse un retenedor para mantener los dientes en su posición.",
      cuandoConsultar:
        "Puede consultar si nota dientes apiñados o separados, si los dientes de arriba y de abajo no encajan bien al cerrar la boca o si tiene dificultad para morder. La ortodoncia puede realizarse en niños, adolescentes y adultos. El odontólogo evalúa cada caso y le indicará si el tratamiento es necesario y qué opción es adecuada para usted.",
    },
    destacado: true,
    revisado: false,
  },
  {
    slug: "profilaxis",
    nombre: "Profilaxis (limpieza dental)",
    especialidad: "Odontología general",
    resumen: "Limpieza dental profesional para retirar placa y sarro.",
    explicacion: {
      queEs:
        "La profilaxis es una limpieza dental profesional que se realiza en el consultorio. Es un procedimiento preventivo que complementa, sin reemplazar, el cepillado que usted hace en casa.",
      paraQueSirve:
        "Sirve para retirar la placa bacteriana y el sarro (placa endurecida) que se acumulan en los dientes y que el cepillo y el hilo dental no logran eliminar por completo. Ayuda a cuidar la salud de las encías y permite al odontólogo revisar el estado de su boca.",
      procedimiento:
        "En términos generales, se retira el sarro con instrumentos especiales, se pulen las superficies de los dientes y se dan indicaciones de higiene para el cuidado en casa. Si durante la limpieza se encuentra algo que requiera atención, el odontólogo se lo explicará.",
      cuandoConsultar:
        "Conviene acudir si nota sangrado de las encías al cepillarse, mal aliento persistente o sarro visible, o si ha pasado tiempo desde su última revisión. La frecuencia adecuada varía de una persona a otra: el odontólogo evalúa cada caso y le indicará cada cuánto le conviene.",
    },
    destacado: true,
    revisado: false,
  },
  {
    slug: "servicio-por-definir-1",
    nombre: "Servicio por definir 1",
    especialidad: "Especialidad por definir",
    resumen: "Resumen por definir.",
    explicacion: null,
    destacado: false,
    revisado: false,
  },
  {
    slug: "servicio-por-definir-2",
    nombre: "Servicio por definir 2",
    especialidad: "Especialidad por definir",
    resumen: "Resumen por definir.",
    explicacion: null,
    destacado: false,
    revisado: false,
  },
  {
    slug: "servicio-por-definir-3",
    nombre: "Servicio por definir 3",
    especialidad: "Especialidad por definir",
    resumen: "Resumen por definir.",
    explicacion: null,
    destacado: false,
    revisado: false,
  },
];

export function obtenerServicio(slug: string): Servicio | undefined {
  return servicios.find((s) => s.slug === slug);
}

export function serviciosDestacados(): Servicio[] {
  return servicios.filter((s) => s.destacado);
}

/** Servicios agrupados por especialidad, en el orden en que aparecen. */
export function serviciosPorEspecialidad(): {
  especialidad: string;
  servicios: Servicio[];
}[] {
  const grupos = new Map<string, Servicio[]>();
  for (const servicio of servicios) {
    const lista = grupos.get(servicio.especialidad) ?? [];
    lista.push(servicio);
    grupos.set(servicio.especialidad, lista);
  }
  return Array.from(grupos, ([especialidad, lista]) => ({
    especialidad,
    servicios: lista,
  }));
}
