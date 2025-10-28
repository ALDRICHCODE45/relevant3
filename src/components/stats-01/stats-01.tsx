import React from "react";

const Stats01Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-(--breakpoint-xl) mx-auto py-12 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter">
          ¿Por qué elegir Relevant?
        </h2>
        <p className="mt-4 text-xl text-muted-foreground">
          Nuestros resultados hablan por sí solos...
        </p>

        <div className="mt-16 sm:mt-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 justify-center">
          <div className="max-w-3xs">
            <span className="text-5xl font-semibold">95%</span>
            <p className="mt-6 text-lg">
              de nuestros candidatos permanecen en sus posiciones más de 2 años
            </p>
          </div>
          <div className="max-w-3xs">
            <span className="text-5xl font-semibold">98%</span>
            <p className="mt-6 text-lg">
              de satisfacción de nuestros clientes con el proceso de
              reclutamiento
            </p>
          </div>
          <div className="max-w-3xs">
            <span className="text-5xl font-semibold">45</span>
            <p className="mt-6 text-lg">
              días promedio para encontrar el candidato ideal para roles C-Level
              TI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats01Page;
