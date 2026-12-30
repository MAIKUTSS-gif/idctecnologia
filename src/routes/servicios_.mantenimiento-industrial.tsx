import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Radio, Wind, Cpu, ScanEye, ShieldCheck, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/servicios_/mantenimiento-industrial")({
  head: () => ({
    meta: [
      { title: "Mantenimiento industrial | IDC Tecnología" },
      { name: "description", content: "Servicios de mantenimiento preventivo, correctivo, predictivo e integral, reparaciones industriales y mejoras de instalaciones en IDC Tecnología." },
      { property: "og:title", content: "Mantenimiento industrial | IDC Tecnología" },
      { property: "og:description", content: "Servicios de mantenimiento preventivo, correctivo, predictivo e integral, reparaciones industriales y mejoras de instalaciones en IDC Tecnología." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://idctecnologia.vercel.app/servicios/mantenimiento-industrial" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://idctecnologia.vercel.app/servicios/mantenimiento-industrial" }],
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
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">Mantenimiento industrial</h1>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Servicios</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Mantenimiento preventivo</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Revisiones periódicas y prevención de averías.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Mantenimiento correctivo</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Diagnóstico y reparación de averías.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Mantenimiento predictivo</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Detección anticipada de posibles fallos.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Mantenimiento integral</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Gestión global del mantenimiento industrial.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Reparaciones industriales</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Soluciones mecánicas, eléctricas y técnicas.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Mejoras y modificaciones</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Optimización y adaptación de instalaciones.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Sectores industriales que solicitan nuestro servicio de mantenimiento</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Industria alimentaria y bebidas.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Automoción y componentes.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Industria farmacéutica y química.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Metalurgia y transformación de metales.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Empresas logísticas y centros de distribución.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Fabricación y transformación industrial.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Fabricación de componentes electrónicos.</span></li>
          </ul>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Por qué elegirnos</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Más de 30 años de experiencia</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Trayectoria consolidada en el mantenimiento de instalaciones y equipos industriales con cartera de clientes estable.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Equipo técnico especializado</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Profesionales cualificados y con experiencia en entornos y procesos industriales.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Atención personalizada</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Soluciones adaptadas a las necesidades de cada empresa y cada instalación.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Orientación a resultados</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Trabajamos para reducir incidencias, mejorar la fiabilidad y evitar interrupciones productivas.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <h3 className="text-lg font-semibold leading-snug">Proximidad y conocimiento del entorno industrial</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Empresa implantada en la Comunidad de Madrid, con capacidad de atención en su ámbito geográfico de actuación.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Calidad, seguridad y prevención de riesgos laborales</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Certificaciones ISO 9001 e ISO 14001.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Política de calidad.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Política medioambiental.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Prevención de riesgos laborales.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Formación y cualificación del personal.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Coordinación de actividades empresariales (CAE).</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Procedimientos de trabajo seguro.</span></li>
            <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-foreground/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" /><span className="leading-relaxed">Seguros de responsabilidad civil.</span></li>
          </ul>
        </div>
      </section>
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-10 max-w-4xl font-display text-3xl font-semibold tracking-tight md:text-4xl">Cómo trabajamos</h2>
          <ol className="grid gap-6 md:grid-cols-2">
            <li className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 font-display text-xl font-semibold text-electric" aria-hidden="true">1</span>
              <h3 className="text-lg font-semibold leading-snug">Análisis de necesidades</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Escuchamos al cliente y conocemos sus instalaciones, maquinaria y necesidades de mantenimiento.</p>
            </li>
            <li className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 font-display text-xl font-semibold text-electric" aria-hidden="true">2</span>
              <h3 className="text-lg font-semibold leading-snug">Estudio y propuesta técnica</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Analizamos los trabajos necesarios y presentamos una propuesta adaptada a cada empresa.</p>
            </li>
            <li className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 font-display text-xl font-semibold text-electric" aria-hidden="true">3</span>
              <h3 className="text-lg font-semibold leading-snug">Planificación y ejecución</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Organizamos los recursos técnicos y realizamos los trabajos acordados.</p>
            </li>
            <li className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-electric/10 font-display text-xl font-semibold text-electric" aria-hidden="true">4</span>
              <h3 className="text-lg font-semibold leading-snug">Seguimiento y mejora continua</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Evaluamos las intervenciones y proponemos mejoras para optimizar el mantenimiento.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-elevated md:p-12">
            <Button asChild variant="hero" size="xl" className="mt-8 w-full sm:w-auto">
              <Link to="/contacto" search={{ service: "Mantenimiento industrial", message: "Me interesa: Mantenimiento industrial" }}>Solicitar información <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
