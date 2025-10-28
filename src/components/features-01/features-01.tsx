import {
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
} from "lucide-react";
import React from "react";

const features = [
  {
    icon: Settings2,
    title: "Búsqueda Especializada",
    description:
      "Metodología avanzada para identificar y contactar ejecutivos TI de alto nivel en el mercado.",
  },
  {
    icon: Blocks,
    title: "Evaluación Técnica",
    description:
      "Assessment completo que incluye competencias técnicas, liderazgo y visión estratégica.",
  },
  {
    icon: Bot,
    title: "Inteligencia de Mercado",
    description:
      "Análisis profundo del mercado de talento TI con datos actualizados y tendencias del sector.",
  },
  {
    icon: Film,
    title: "Presentación Profesional",
    description:
      "Presentación ejecutiva de candidatos con portfolios detallados y casos de éxito.",
  },
  {
    icon: ChartPie,
    title: "Métricas de Éxito",
    description:
      "Seguimiento continuo del rendimiento y satisfacción de los candidatos colocados.",
  },
  {
    icon: MessageCircle,
    title: "Soporte Continuo",
    description:
      "Acompañamiento durante todo el proceso de integración y primeros meses en el cargo.",
  },
];

const Features01Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div>
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">
          Nuestra Metodología de Reclutamiento
        </h2>
        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-(--breakpoint-lg) mx-auto px-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col border rounded-xl py-6 px-5 bg-background/60 backdrop-blur-md"
            >
              <div className="mb-4 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <feature.icon className="size-5" />
              </div>
              <span className="text-lg font-semibold">{feature.title}</span>
              <p className="mt-1 text-foreground/80 text-[15px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features01Page;
