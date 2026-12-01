// Contenido de la página "Sobre mí"

export const about = {
  hero: {
    label: "Sobre mí",
    title: "Hola, soy Fede.",
    intro: "Diseño productos digitales y los llevo a código: de la idea a algo que funciona.",
    chips: ["● Disponible para proyectos", "Argentina · remoto", "UX/UI + Desarrollo"],
    portrait: undefined as string | undefined, // ruta al PNG sin fondo, cuando lo tengas
  },
  bio: {
    label: "Quién soy",
    title: "Diseñador que también construye.",
    paragraphs: [
      "Primero soy diseñador UX/UI: investigo, defino flujos y diseño interfaces. Me enfoco en entender el problema antes de dibujar, y en que cada pantalla sea clara, útil y se pueda construir.",
      "Además desarrollo: llevo mis diseños a código con React, en web y mobile, así lo que se diseña es lo que finalmente se usa.",
      // Provisorio: reemplazar por algo personal
      "[A completar] Algo personal: qué te mueve, qué hacés fuera de los proyectos.",
    ],
  },
};
