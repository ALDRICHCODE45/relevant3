import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookCheck,
  ChartPie,
  FolderSync,
  Goal,
  Users,
  Zap,
} from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Goal,
    title: "Identificación de Talento",
    description:
      "Identificamos y evaluamos ejecutivos C-Level con experiencia específica en tecnología, asegurando el mejor ajuste cultural y técnico.",
  },
  {
    icon: BookCheck,
    title: "Evaluación Especializada",
    description:
      "Proceso de evaluación riguroso que incluye assessment técnico, liderazgo y compatibilidad cultural para roles ejecutivos TI.",
  },
  {
    icon: ChartPie,
    title: "Análisis de Mercado",
    description:
      "Proporcionamos insights detallados del mercado de talento TI, salarios competitivos y tendencias del sector tecnológico.",
  },
  {
    icon: Users,
    title: "Red de Contactos",
    description:
      "Acceso a una extensa red de profesionales TI de alto nivel, incluyendo CTOs, CIOs y líderes tecnológicos.",
  },
  {
    icon: FolderSync,
    title: "Proceso Eficiente",
    description:
      "Metodología probada que acelera el proceso de reclutamiento sin comprometer la calidad de la selección.",
  },
  {
    icon: Zap,
    title: "Resultados Garantizados",
    description:
      "Compromiso con resultados excepcionales: el 95% de nuestros candidatos permanecen en sus posiciones más de 2 años.",
  },
];

const Features04Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-(--breakpoint-lg) w-full py-12 px-6">
        <h2 className="text-4xl md:text-5xl md:leading-14 font-semibold tracking-[-0.03em] max-w-lg">
          Nuestros Servicios de Reclutamiento TI
        </h2>
        <div className="mt-6 md:mt-10 w-full mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <Accordion defaultValue="item-0" type="single" className="w-full">
              {features.map(({ title, description, icon: Icon }, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="group/accordion-item data-[state=open]:border-b-2 data-[state=open]:border-primary"
                >
                  <AccordionTrigger className="text-lg [&>svg]:hidden group-first/accordion-item:pt-0">
                    <div className="flex items-center gap-4">
                      <Icon />
                      {title}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-[17px] leading-relaxed text-muted-foreground">
                    {description}
                    <div className="mt-6 mb-2 md:hidden aspect-video w-full bg-muted rounded-xl" />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Media */}
          <div className="hidden md:block w-full max-w-[480px] aspect-video bg-muted rounded-2xl relative">
            <Image
              src="/2.png"
              alt="Relevant - Servicios de Reclutamiento TI"
              fill
              style={{ objectFit: "cover" }}
              className="rounded-xl"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features04Page;
