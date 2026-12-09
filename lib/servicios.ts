// Servicios del consultorio.
// Lista y asignación a profesionales: datos CANDIDATOS entregados por el consultorio,
// pendientes de confirmación.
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
  /** El consultorio pide una valoración previa antes de este tratamiento. */
  requiereValoracion: boolean;
  /** true solo cuando un odontólogo del consultorio validó el texto. */
  revisado: boolean;
};

export const servicios: Servicio[] = [
  // Odontología general
  {
    slug: "consulta-y-diagnostico",
    nombre: "Consulta y diagnóstico",
    especialidad: "Odontología general",
    resumen: "Revisión de la boca para conocer su estado y conversar sobre las opciones.",
    explicacion: {
      queEs:
        "Es la cita en la que el odontólogo revisa sus dientes, encías y boca, y conversa con usted sobre lo que nota o le preocupa.",
      paraQueSirve:
        "Sirve para conocer el estado de su salud bucal y, si hace falta algún tratamiento, explicarle las opciones disponibles para que usted pueda decidir con información.",
      procedimiento:
        "En términos generales, el odontólogo le pregunta por sus molestias y antecedentes, revisa la boca y, si lo considera necesario, puede pedir una radiografía u otro examen. Al final le explica lo que encontró y los pasos que sugiere.",
      cuandoConsultar:
        "Puede pedir una consulta si tiene alguna molestia, si nota un cambio en sus dientes o encías, o si hace tiempo que no se revisa. El odontólogo evalúa cada caso y le indicará qué es lo adecuado para usted.",
    },
    destacado: false,
    requiereValoracion: false,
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
    requiereValoracion: false,
    revisado: false,
  },
  {
    slug: "restauraciones",
    nombre: "Restauraciones",
    especialidad: "Odontología general",
    resumen: "Reparación de dientes afectados por caries o pequeñas fracturas.",
    explicacion: {
      queEs:
        "Una restauración, también llamada obturación, es la reparación de una parte del diente que se perdió o se dañó, por ejemplo por una caries o una pequeña fractura.",
      paraQueSirve:
        "Busca devolver al diente su forma y su función para que pueda seguir usándose al masticar, y ayuda a proteger la zona tratada.",
      procedimiento:
        "En términos generales, el odontólogo retira la parte dañada del diente, lo limpia y lo rellena con un material adecuado, que luego se ajusta a la forma del diente y a su mordida. El material y los pasos dependen de cada caso.",
      cuandoConsultar:
        "Conviene consultar si nota un hueco o una mancha oscura en un diente, sensibilidad al comer algo dulce, frío o caliente, o si se le rompió un pedazo de diente o de una restauración anterior. El odontólogo evalúa cada caso y le explicará la opción adecuada para usted.",
    },
    destacado: false,
    requiereValoracion: false,
    revisado: false,
  },
  {
    slug: "sellantes",
    nombre: "Sellantes",
    especialidad: "Odontología general",
    resumen: "Capa protectora en las muelas para ayudar a prevenir caries.",
    explicacion: {
      queEs:
        "Los sellantes son una capa delgada de material que se coloca sobre la superficie de masticación de las muelas, donde hay surcos pequeños en los que se acumulan restos de comida.",
      paraQueSirve:
        "Son una medida preventiva: ayudan a proteger esos surcos para que sea más difícil que se forme una caries. Se usan con frecuencia en niños y adolescentes, aunque también pueden indicarse en adultos.",
      procedimiento:
        "En términos generales, se limpia la superficie de la muela, se prepara y se aplica el sellante, que luego se endurece. Con el tiempo se revisa en los controles por si necesita retocarse. Los sellantes complementan, pero no reemplazan, el cepillado y el hilo dental.",
      cuandoConsultar:
        "Puede preguntar por los sellantes cuando salen las muelas permanentes de sus hijos o si usted tiene surcos profundos en las muelas. El odontólogo evalúa cada caso y le indicará si son adecuados.",
    },
    destacado: false,
    requiereValoracion: false,
    revisado: false,
  },
  {
    slug: "blanqueamiento",
    nombre: "Blanqueamiento dental",
    especialidad: "Odontología general",
    resumen: "Tratamiento para aclarar el color de los dientes naturales.",
    explicacion: {
      queEs:
        "El blanqueamiento dental es un tratamiento estético que busca aclarar el tono de los dientes naturales mediante productos aplicados bajo indicación del odontólogo.",
      paraQueSirve:
        "Se usa cuando los dientes se han oscurecido o manchado con el tiempo. El resultado varía de una persona a otra, y el material de las restauraciones, coronas o prótesis no cambia de color con el blanqueamiento.",
      procedimiento:
        "Antes de empezar, el odontólogo revisa los dientes y las encías, porque algunas situaciones deben atenderse primero. Luego se aplica el producto en el consultorio, en casa con indicaciones precisas, o de ambas formas, según el caso. Puede aparecer sensibilidad temporal, que el odontólogo le explicará cómo manejar.",
      cuandoConsultar:
        "Puede consultar si le preocupa el color de sus dientes. El blanqueamiento no es adecuado para todas las personas: el odontólogo evalúa cada caso y le indicará si es una opción para usted.",
    },
    destacado: false,
    requiereValoracion: false,
    revisado: false,
  },
  {
    slug: "extracciones-simples",
    nombre: "Extracciones simples",
    especialidad: "Odontología general",
    resumen: "Retiro de un diente que no puede conservarse, cuando el caso es sencillo.",
    explicacion: {
      queEs:
        "Una extracción simple es el retiro de un diente que está visible en la boca y que, tras la evaluación, no puede conservarse.",
      paraQueSirve:
        "Se indica, por ejemplo, cuando un diente está muy dañado por caries o por una fractura, o cuando lo requiere otro tratamiento. Siempre que sea posible, se buscan primero opciones para conservar el diente.",
      procedimiento:
        "En términos generales, el odontólogo revisa la zona, aplica anestesia local y retira el diente. Después le da indicaciones de cuidado para los días siguientes. Si el caso resulta más complejo de lo esperado, se lo explicará y le indicará cómo seguir.",
      cuandoConsultar:
        "Conviene consultar si tiene un diente muy dañado, flojo o que le causa molestias. El odontólogo evalúa cada caso y le indicará si la extracción es necesaria o si hay otras opciones.",
    },
    destacado: false,
    requiereValoracion: false,
    revisado: false,
  },
  // Ortodoncia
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
    requiereValoracion: false,
    revisado: false,
  },
  // Endodoncia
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
    requiereValoracion: false,
    revisado: false,
  },
  // Implantología
  {
    slug: "implantes",
    nombre: "Implantes dentales",
    especialidad: "Implantología",
    resumen: "Reemplazo de dientes perdidos mediante una pieza fijada en el hueso.",
    explicacion: {
      queEs:
        "Un implante dental es una pieza pequeña, por lo general de titanio, que se coloca en el hueso del maxilar para reemplazar la raíz de un diente perdido. Sobre ella se coloca después una corona u otra prótesis.",
      paraQueSirve:
        "Es una de las opciones para reponer uno o varios dientes que faltan, con el fin de recuperar la función al masticar y completar la sonrisa. No es la única opción, y no todas las personas son candidatas.",
      procedimiento:
        "Antes de decidir, se hace una valoración que suele incluir radiografías u otros estudios para conocer el estado del hueso y de las encías. Si el implante es adecuado, se coloca con anestesia local y se espera un tiempo de cicatrización antes de colocar la corona o prótesis. Los pasos y los tiempos dependen de cada caso.",
      cuandoConsultar:
        "Puede consultar si le falta uno o varios dientes y quiere conocer las opciones para reponerlos. El odontólogo evalúa cada caso y le explicará si los implantes u otra alternativa son adecuados para usted.",
    },
    destacado: false,
    requiereValoracion: true,
    revisado: false,
  },
  // Cirugía oral
  {
    slug: "extraccion-de-terceros-molares",
    nombre: "Extracción de terceros molares",
    especialidad: "Cirugía oral",
    resumen: "Retiro de las muelas del juicio cuando lo indica la valoración.",
    explicacion: {
      queEs:
        "Los terceros molares, conocidos como muelas del juicio, son las últimas muelas en salir, por lo general al final de la adolescencia o en la edad adulta. A veces no tienen espacio suficiente para salir bien.",
      paraQueSirve:
        "Su extracción se indica cuando la muela causa o puede causar problemas, por ejemplo si está retenida bajo la encía o el hueso, si sale torcida o si afecta a las muelas vecinas. No todas las muelas del juicio necesitan retirarse.",
      procedimiento:
        "Siempre se hace primero una valoración, que suele incluir una radiografía para ver la posición de la muela. Con esa información, el odontólogo le explica el procedimiento, que se realiza con anestesia local, y le da indicaciones de cuidado para los días siguientes.",
      cuandoConsultar:
        "Conviene consultar si siente molestias o hinchazón al fondo de la boca, o si le recomendaron revisar sus muelas del juicio. El odontólogo evalúa cada caso y le indicará si la extracción es necesaria.",
    },
    destacado: false,
    requiereValoracion: true,
    revisado: false,
  },
  // Rehabilitación oral
  {
    slug: "protesis-dentales",
    nombre: "Prótesis dentales",
    especialidad: "Rehabilitación oral",
    resumen: "Reemplazo de dientes perdidos con piezas fijas o removibles.",
    explicacion: {
      queEs:
        "Una prótesis dental es un aparato que reemplaza uno o varios dientes perdidos. Puede ser removible, cuando usted puede retirarla para limpiarla, o fija, cuando queda unida a dientes o implantes.",
      paraQueSirve:
        "Busca recuperar la función al masticar y al hablar, y la apariencia de la sonrisa, además de ayudar a que los demás dientes no se muevan hacia los espacios vacíos.",
      procedimiento:
        "Primero se hace una valoración para conocer el estado de la boca y elegir el tipo de prótesis. Luego se toman medidas o impresiones, se prueba la prótesis y se ajusta en una o varias citas. El odontólogo le explica cómo usarla y cuidarla.",
      cuandoConsultar:
        "Puede consultar si le faltan dientes, si su prótesis actual le queda floja o le molesta, o si quiere conocer las opciones disponibles. El odontólogo evalúa cada caso y le indicará la alternativa adecuada para usted.",
    },
    destacado: false,
    requiereValoracion: true,
    revisado: false,
  },
  {
    slug: "coronas",
    nombre: "Coronas",
    especialidad: "Rehabilitación oral",
    resumen: "Funda que cubre y protege un diente muy dañado.",
    explicacion: {
      queEs:
        "Una corona es una funda hecha a la medida que cubre toda la parte visible de un diente. También se coloca sobre un implante para reemplazar un diente perdido.",
      paraQueSirve:
        "Se usa para proteger y devolver la forma a un diente muy debilitado, por ejemplo después de una endodoncia, de una fractura grande o cuando una restauración ya no es suficiente.",
      procedimiento:
        "En términos generales, después de la valoración se prepara el diente, se toman medidas para fabricar la corona y, mientras tanto, puede colocarse una provisional. En una cita posterior se prueba, se ajusta y se fija la corona definitiva.",
      cuandoConsultar:
        "Puede consultar si tiene un diente muy dañado, con una restauración grande o tratado con endodoncia. El odontólogo evalúa cada caso y le indicará si una corona es adecuada para usted.",
    },
    destacado: false,
    requiereValoracion: true,
    revisado: false,
  },
  {
    slug: "puentes",
    nombre: "Puentes",
    especialidad: "Rehabilitación oral",
    resumen: "Prótesis fija que reemplaza dientes perdidos apoyándose en los vecinos.",
    explicacion: {
      queEs:
        "Un puente es una prótesis fija que reemplaza uno o más dientes perdidos. Se sostiene en los dientes vecinos o en implantes, que funcionan como pilares.",
      paraQueSirve:
        "Busca rellenar el espacio que deja un diente perdido para recuperar la función al masticar y la apariencia, y para evitar que los dientes cercanos se muevan.",
      procedimiento:
        "Después de la valoración, se preparan los dientes que servirán de apoyo, se toman medidas para fabricar el puente y, mientras tanto, puede colocarse uno provisional. Luego se prueba, se ajusta y se fija. El odontólogo le explica cómo limpiarlo bien.",
      cuandoConsultar:
        "Puede consultar si le falta un diente y quiere conocer las opciones para reponerlo. El odontólogo evalúa cada caso y le explicará si un puente u otra alternativa es adecuada para usted.",
    },
    destacado: false,
    requiereValoracion: true,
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
