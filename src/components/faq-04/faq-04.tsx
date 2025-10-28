import {
  BadgeDollarSign,
  Route,
  ShieldCheck,
  Truck,
  Undo2,
  UserRoundCheck,
} from "lucide-react";

const faq = [
  {
    icon: Undo2,
    question: "¿Cuál es su política de garantía?",
    answer:
      "Ofrecemos garantía de 6 meses en todas nuestras colocaciones. Si el candidato no cumple con las expectativas, realizamos una nueva búsqueda sin costo adicional.",
  },
  {
    icon: Route,
    question: "¿Cómo funciona el proceso de reclutamiento?",
    answer:
      "Nuestro proceso incluye: análisis de necesidades, búsqueda especializada, evaluación técnica y cultural, presentación de candidatos y acompañamiento en la integración.",
  },
  {
    icon: Truck,
    question: "¿Trabajan a nivel internacional?",
    answer:
      "Sí, tenemos presencia en México, Estados Unidos y Canadá. Nuestro enfoque especializado en TI nos permite trabajar con empresas globales y candidatos internacionales.",
  },
  {
    icon: BadgeDollarSign,
    question: "¿Cuáles son sus tarifas?",
    answer:
      "Nuestras tarifas se basan en el salario del candidato colocado, típicamente entre 20-30% del salario anual. Solo cobramos cuando se realiza una colocación exitosa.",
  },
  {
    icon: ShieldCheck,
    question: "¿Qué pasa si el candidato no funciona?",
    answer:
      "Si el candidato no cumple con las expectativas durante el período de garantía, realizamos una nueva búsqueda sin costo adicional y proporcionamos soporte adicional.",
  },
  {
    icon: UserRoundCheck,
    question: "¿Cómo puedo contactar con ustedes?",
    answer:
      "Puedes contactarnos por email a info@relevant.com.mx o llamarnos al +52 55 1234-5678. También ofrecemos consultas gratuitas para evaluar tus necesidades.",
  },
];

const FAQ04 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-(--breakpoint-lg)">
        <h2 className="text-4xl md:text-5xl leading-[1.15]! font-semibold tracking-tighter text-center">
          Preguntas Frecuentes
        </h2>
        <p className="mt-3 text-xl text-center text-muted-foreground">
          Respuestas rápidas a las preguntas más comunes sobre nuestros
          servicios de reclutamiento TI.
        </p>

        <div className="mt-12 grid md:grid-cols-2 rounded-xl gap-4">
          {faq.map(({ question, answer, icon: Icon }) => (
            <div key={question} className="border p-6 rounded-xl">
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-accent">
                <Icon />
              </div>
              <div className="mt-5 mb-2 flex items-start gap-2 text-[1.35rem] font-semibold tracking-tight">
                <span>{question}</span>
              </div>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ04;
