import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Radio, Wind, Cpu, ScanEye, ShieldCheck, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/servicios_/distribucion-tecnica")({
  head: () => ({
    meta: [
      { title: "Distribución técnica | IDC Tecnología" },
      { name: "description", content: "Asesoramiento y suministro de componentes industriales: sensores, neumática, automatización, visión artificial, seguridad e instrumentación en IDC Tecnología." },
      { property: "og:title", content: "Distribución técnica | IDC Tecnología" },
      { property: "og:description", content: "Asesoramiento y suministro de componentes industriales: sensores, neumática, automatización, visión artificial, seguridad e instrumentación en IDC Tecnología." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://idctecnologia.vercel.app/servicios/distribucion-tecnica" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://idctecnologia.vercel.app/servicios/distribucion-tecnica" }],
  }),
  component: DivisionPage,
});

function DivisionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-graphite pb-20 pt-40 text-graphite-foreground lg:pt-52">
        <div className="absolute inset-0 grid-bg-dark opacity-30" aria-hidden="true" />
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-electric/20 blur-[140px]" aria-hidden="true" />
        <div className="container relative mx-auto max-w-5xl px-4">
          <div className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">Servicios</div>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">Distribución técnica</h1>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Por qué elegirnos</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Asesoramiento técnico</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Te ayudamos a encontrar los componentes más adecuados para cada aplicación industrial.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Soluciones de calidad</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Seleccionamos componentes de fabricantes especializados y reconocidos.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Agilidad de respuesta</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Trabajamos para ofrecer respuestas rápidas y facilitar el suministro de componentes.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Atención personalizada</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cada cliente y cada proyecto tienen necesidades diferentes. Nos implicamos en encontrar la solución más competitiva.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Familias de productos y soluciones</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><Radio className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Sensores y detección</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Soluciones para la detección, medición y supervisión de procesos.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><Wind className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Neumática industrial</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Componentes para el control y accionamiento de sistemas neumáticos.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><Cpu className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Automatización y control</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Componentes para el control, supervisión y gestión de instalaciones.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><ScanEye className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Visión artificial</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Soluciones para el control de calidad, lectura de caracteres y posicionado de robots.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Seguridad industrial</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Relés de seguridad, barreras inmateriales, escáneres e interruptores de seguridad.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric"><Gauge className="h-5 w-5" aria-hidden="true" /></div>
              <h3 className="text-lg font-semibold leading-snug">Instrumentación</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Equipos para la medición y control de variables de proceso.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Marcas representadas</h2>
          <div className="mt-8 flex flex-wrap gap-6">
            <a href="https://www.sick.com" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card px-8 py-5 text-xl font-semibold text-primary shadow-soft transition-colors hover:bg-surface">SICK</a>
            <a href="https://www.smc.eu" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card px-8 py-5 text-xl font-semibold text-primary shadow-soft transition-colors hover:bg-surface">SMC</a>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elevated md:p-12">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">¿Buscas un proveedor industrial que entienda tus necesidades?</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">No siempre es fácil encontrar el componente adecuado, localizar una alternativa compatible o disponer de asesoramiento para resolver una necesidad técnica.</p>
            <p className="mt-4 leading-relaxed text-foreground/80">En IDC Tecnología queremos ponértelo fácil.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span>¿Necesitas localizar un componente industrial?</span></li>
              <li className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span>¿Buscas una alternativa a una referencia concreta?</span></li>
              <li className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span>¿Estás desarrollando un nuevo proyecto de automatización?</span></li>
              <li className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span>¿Necesitas un proveedor que responda con agilidad?</span></li>
              <li className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span>¿Quieres mejorar o actualizar una instalación existente?</span></li>
            </ul>
            <Button asChild variant="hero" size="xl" className="mt-8 w-full sm:w-auto">
              <Link to="/contacto" search={{ service: "Distribución de componentes", message: "Me interesa: Distribución técnica" }}>Solicitar asesoramiento <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
