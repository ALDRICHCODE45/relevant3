import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MailIcon, MapPinIcon, MessageCircle, PhoneIcon } from "lucide-react";
import Link from "next/link";

const Contact02Page = () => (
  <div className="min-h-screen flex items-center justify-center py-16">
    <div className="w-full max-w-(--breakpoint-xl) mx-auto px-6 xl:px-0">
      <b className="text-muted-foreground uppercase font-semibold text-sm">
        Contáctanos
      </b>
      <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
        ¡Hablemos sobre tu próximo líder TI!
      </h2>
      <p className="mt-3 text-base sm:text-lg text-muted-foreground">
        Estamos aquí para ayudarte a encontrar el talento ejecutivo perfecto.
        Completa el formulario o envíanos un email directamente.
      </p>
      <div className="mt-24 grid lg:grid-cols-2 gap-16 md:gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
          <div>
            <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
              <MailIcon />
            </div>
            <h3 className="mt-6 font-semibold text-xl">Email</h3>
            <p className="my-2.5 text-muted-foreground">
              Nuestro equipo especializado está listo para ayudarte.
            </p>
            <Link
              className="font-medium text-primary"
              href="mailto:info@relevant.com.mx"
            >
              info@relevant.com.mx
            </Link>
          </div>
          <div>
            <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
              <MessageCircle />
            </div>
            <h3 className="mt-6 font-semibold text-xl">Chat en vivo</h3>
            <p className="my-2.5 text-muted-foreground">
              Nuestro equipo especializado está listo para ayudarte.
            </p>
            <Link className="font-medium text-primary" href="#">
              Iniciar chat
            </Link>
          </div>
          <div>
            <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
              <MapPinIcon />
            </div>
            <h3 className="mt-6 font-semibold text-xl">Oficina</h3>
            <p className="my-2.5 text-muted-foreground">
              Visítanos en nuestra oficina principal.
            </p>
            <Link
              className="font-medium text-primary"
              href="https://map.google.com"
              target="_blank"
            >
              Av. Insurgentes Sur 1234
              <br />
              Col. Del Valle, CDMX 03100
            </Link>
          </div>
          <div>
            <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
              <PhoneIcon />
            </div>
            <h3 className="mt-6 font-semibold text-xl">Teléfono</h3>
            <p className="my-2.5 text-muted-foreground">
              Lun-Vie de 9am a 6pm.
            </p>
            <Link className="font-medium text-primary" href="tel:+525512345678">
              +52 55 1234-5678
            </Link>
          </div>
        </div>

        {/* Form */}
        <Card className="bg-background/60 backdrop-blur-md border shadow-none py-0">
          <CardContent className="p-6 md:p-8">
            <form>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="col-span-2 sm:col-span-1">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input
                    placeholder="Nombre"
                    id="firstName"
                    className="mt-2 bg-white h-10 shadow-none"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input
                    placeholder="Apellido"
                    id="lastName"
                    className="mt-2 bg-white h-10 shadow-none"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    placeholder="Email"
                    id="email"
                    className="mt-2 bg-white h-10 shadow-none"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea
                    id="message"
                    placeholder="Cuéntanos sobre tu necesidad de reclutamiento..."
                    className="mt-2 bg-white shadow-none"
                    rows={6}
                  />
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <Checkbox id="acceptTerms" className="bg-background" />
                  <Label htmlFor="acceptTerms" className="gap-0">
                    Aceptas nuestros
                    <Link href="#" className="underline ml-1">
                      términos y condiciones
                    </Link>
                    <span>.</span>
                  </Label>
                </div>
              </div>
              <Button className="mt-6 w-full" size="lg">
                Enviar Mensaje
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

export default Contact02Page;
