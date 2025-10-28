import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import Link from "next/link";
import React, { ComponentProps } from "react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    designation: "CTO",
    company: "TechCorp México",
    testimonial:
      "Relevant encontró al CTO perfecto para nuestra startup en solo 6 semanas. Su conocimiento del mercado TI es excepcional.",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Ana Rodríguez",
    designation: "VP de Ingeniería",
    company: "InnovateX",
    testimonial:
      "El proceso de evaluación fue riguroso y profesional. Encontramos un líder técnico que transformó completamente nuestro equipo.",
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 3,
    name: "Miguel Torres",
    designation: "CEO",
    company: "DataFlow Systems",
    testimonial:
      "Relevant nos ayudó a encontrar un CIO con experiencia en transformación digital. Los resultados han sido extraordinarios.",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Laura González",
    designation: "Directora de TI",
    company: "FinTech Solutions",
    testimonial:
      "Su metodología especializada en TI nos ahorró meses de búsqueda. El candidato fue exactamente lo que necesitábamos.",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    name: "Roberto Silva",
    designation: "Fundador",
    company: "CloudTech",
    testimonial:
      "La mejor inversión que hemos hecho. Relevant entendió perfectamente nuestras necesidades técnicas y culturales.",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    id: 6,
    name: "Patricia López",
    designation: "VP de Producto",
    company: "AI Innovations",
    testimonial:
      "Su red de contactos en el sector TI es impresionante. Encontramos al líder perfecto para nuestro equipo de IA.",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
];

const Testimonial04 = () => (
  <div className="min-h-screen flex justify-center items-center py-12">
    <div className="h-full w-full">
      <h2 className="text-5xl font-semibold text-center tracking-[-0.03em] px-6 text-pretty">
        Casos de Éxito
      </h2>
      <p className="mt-3 text-center text-muted-foreground text-xl">
        Historias reales de empresas que encontraron a sus líderes TI ideales
      </p>
      <div className="mt-14 relative">
        <div className="z-10 absolute left-0 inset-y-0 w-[15%] bg-gradient-to-r from-background to-transparent" />
        <div className="z-10 absolute right-0 inset-y-0 w-[15%] bg-gradient-to-l from-background to-transparent" />
        <Marquee pauseOnHover className="[--duration:20s]">
          <TestimonialList />
        </Marquee>
        <Marquee pauseOnHover reverse className="mt-0 [--duration:20s]">
          <TestimonialList />
        </Marquee>
      </div>
    </div>
  </div>
);

const TestimonialList = () =>
  testimonials.map((testimonial) => (
    <div
      key={testimonial.id}
      className="min-w-96 max-w-sm rounded-xl p-6 bg-background/60 backdrop-blur-md border"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
              {testimonial.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-lg font-semibold">{testimonial.name}</p>
            <p className="text-sm text-gray-500">{testimonial.designation}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" asChild>
          <Link href="#" target="_blank">
            <TwitterLogo className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <p className="mt-5 text-[17px]">{testimonial.testimonial}</p>
    </div>
  ));

const TwitterLogo = (props: ComponentProps<"svg">) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>X</title>
    <path
      fill="currentColor"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  </svg>
);

export default Testimonial04;
