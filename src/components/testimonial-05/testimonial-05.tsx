import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StarIcon } from "lucide-react";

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

const Testimonial05 = () => (
  <div className="min-h-screen flex justify-center items-center py-12 px-6">
    <div>
      <h2 className="text-5xl font-semibold text-center tracking-[-0.03em]">
        Recomendado por Líderes TI
      </h2>
      <p className="mt-3 text-center text-muted-foreground text-xl">
        Ve cómo empresas tecnológicas están logrando mejores resultados con
        nosotros
      </p>
      <div className="mt-8 sm:mt-14 w-full max-w-(--breakpoint-xl) mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden border-r border-background">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col outline-solid outline-1 outline-border px-6 py-8"
            >
              <div className="flex items-center justify-center gap-2">
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
              </div>
              <p className="my-6 text-[17px] text-center max-w-md">
                &quot;{testimonial.testimonial}&quot;
              </p>
              <div className="mt-auto flex items-center justify-center gap-3">
                <Avatar className="size-9">
                  <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
                    {testimonial.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">
                    {testimonial.designation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Testimonial05;
