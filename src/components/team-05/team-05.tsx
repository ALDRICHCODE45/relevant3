import { Button } from "@/components/ui/button";
import { DribbbleIcon, TwitchIcon, TwitterIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const teamMembers = [
  {
    name: "María González",
    title: "Fundadora & CEO",
    bio: "Ex-directora de RRHH en Microsoft México. Especialista en reclutamiento ejecutivo con 15 años de experiencia en TI.",
    imageUrl:
      "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Carlos Rodríguez",
    title: "Director de Reclutamiento TI",
    bio: "Ex-CTO de startups exitosas. Conecta con líderes tecnológicos de alto nivel en México y Estados Unidos.",
    imageUrl:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Ana Martínez",
    title: "Especialista en Evaluación",
    bio: "Psicóloga organizacional especializada en assessment de ejecutivos TI. Certificada en metodologías internacionales.",
    imageUrl:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Roberto Silva",
    title: "Consultor Senior",
    bio: "Ex-VP de Ingeniería en empresas Fortune 500. Experto en identificar talento técnico de nivel ejecutivo.",
    imageUrl:
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Patricia López",
    title: "Especialista en Mercado",
    bio: "Analista de mercado TI con experiencia en Silicon Valley. Proporciona insights sobre tendencias salariales.",
    imageUrl:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Miguel Torres",
    title: "Consultor de Transformación",
    bio: "Ex-CIO con experiencia en transformación digital. Ayuda a empresas a encontrar líderes para proyectos complejos.",
    imageUrl:
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Laura Hernández",
    title: "Especialista en Cultura",
    bio: "Experta en fit cultural y onboarding ejecutivo. Asegura que los candidatos se integren exitosamente en las organizaciones.",
    imageUrl:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    name: "Diego Morales",
    title: "Director de Operaciones",
    bio: "Ex-director de operaciones en empresas tecnológicas. Optimiza procesos de reclutamiento para máxima eficiencia.",
    imageUrl:
      "https://images.pexels.com/photos/2613260/pexels-photo-2613260.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const Team05Page = () => {
  return (
    <div className="flex flex-col justify-center py-8 sm:py-12 px-6 lg:px-8 max-w-(--breakpoint-xl) mx-auto gap-16">
      <div className="text-center max-w-2xl mx-auto">
        <b className="text-center text-muted-foreground text-sm font-semibold uppercase">
          ¡Estamos contratando!
        </b>
        <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tighter">
          Conoce Nuestro Equipo
        </h2>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground">
          Nuestra filosofía es simple — contratamos un equipo diverso y
          apasionado por el reclutamiento TI, y fomentamos una cultura que te
          permite hacer tu mejor trabajo.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row-reverse sm:justify-center gap-3">
          <Button size="lg">Posiciones Abiertas</Button>
          <Button size="lg" variant="outline">
            Sobre Nosotros
          </Button>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        {teamMembers.map((member) => (
          <div key={member.name}>
            <Image
              src={member.imageUrl}
              alt={member.name}
              className="w-full aspect-square rounded-lg object-cover bg-secondary"
              width={600}
              height={600}
            />
            <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
            <p className="text-muted-foreground text-sm">{member.title}</p>
            <p className="mt-3">{member.bio}</p>
            <div className="mt-4 flex items-center gap-2.5">
              <Button
                className="bg-accent hover:bg-accent text-muted-foreground shadow-none"
                size="icon"
                asChild
              >
                <Link href="#" target="_blank">
                  <TwitterIcon className="stroke-muted-foreground" />
                </Link>
              </Button>
              <Button
                className="bg-muted hover:bg-muted text-muted-foreground shadow-none"
                size="icon"
                asChild
              >
                <Link href="#" target="_blank">
                  <DribbbleIcon className="stroke-muted-foreground" />
                </Link>
              </Button>
              <Button
                className="bg-muted hover:bg-muted text-muted-foreground shadow-none"
                size="icon"
                asChild
              >
                <Link href="#" target="_blank">
                  <TwitchIcon className="stroke-muted-foreground" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team05Page;
