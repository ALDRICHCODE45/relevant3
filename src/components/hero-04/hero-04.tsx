import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="min-h-[70vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="max-w-(--breakpoint-xl) w-full mx-auto grid lg:grid-cols-2 gap-12 px-6 lg:py-0">
        <div className="my-auto">
          <Badge
            variant="secondary"
            className="rounded-full py-1 border-border"
            asChild
          >
            <Link href="#">
              Especialistas en TI C-Level{" "}
              <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Badge>
          <h1 className="mt-6 max-w-[17ch] text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-semibold leading-[1.2]! tracking-tighter">
            Reclutamiento Especializado para Líderes TI
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg text-foreground/80">
            En Relevant conectamos empresas con los mejores talentos ejecutivos
            en tecnología. Nuestro enfoque especializado en headhunting C-Level
            garantiza encontrar al líder perfecto para tu organización.
          </p>
          <div className="mt-12 flex items-center gap-4">
            <Button size="lg" className="rounded-full text-base">
              Buscar Talento <ArrowUpRight className="h-5! w-5!" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full text-base shadow-none"
            >
              <CirclePlay className="h-5! w-5!" /> Ver Casos de Éxito
            </Button>
          </div>
        </div>
        <div className="w-full  aspect-video lg:aspect-[4/3] lg:w-[560px] lg:h-auto bg-accent rounded-xl justify-self-center relative overflow-hidden">
          <Image
            src="/1.png"
            alt="Relevant - Reclutamiento Especializado TI"
            fill
            style={{ objectFit: "cover" }}
            className="rounded-xl"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      </div>
    </div>
  );
}
