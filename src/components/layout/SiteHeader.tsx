import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ChevronDown, Menu } from "lucide-react";
import logo from "@/assets/idc-logo.png";
import logoLight from "@/assets/idc-logo-claro.png";

const DARK_TOP_ROUTES = new Set([
  "/servicios",
  "/servicios/mantenimiento-industrial",
  "/servicios/distribucion-tecnica",
  "/proyectos",
  "/trabaja-con-nosotros",
  "/contacto",
  "/sobre-nosotros",
  "/canal-del-informante",
  "/formulario-tecnico",
  "/aviso-legal",
  "/politica-privacidad",
]);

const EMPRESA_ITEMS = [
  { to: "/sobre-nosotros", label: "Sobre nosotros" },
  { to: "/canal-del-informante", label: "Canal del Informante" },
  { to: "/formulario-tecnico", label: "Formulario técnico" },
] as const;

const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/servicios", label: "Servicios" },
  { to: "/proyectos", label: "Proyectos" },
  { to: "/trabaja-con-nosotros", label: "Empleo" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [empresaOpen, setEmpresaOpen] = useState(false);
  const empresaRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onDark = DARK_TOP_ROUTES.has(pathname) && !scrolled;
  const linkColor = onDark
    ? "text-white/90 hover:bg-white/10 hover:text-white"
    : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground";
  const activeColor = onDark ? "text-sky-300" : "text-primary";
  const empresaActive = EMPRESA_ITEMS.some((item) => pathname === item.to);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (empresaRef.current && !empresaRef.current.contains(e.target as Node)) {
        setEmpresaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2 md:py-3" : "py-4 md:py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled
              ? "border border-foreground/10 bg-surface-elevated/95 shadow-soft backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link to="/" className="relative flex items-center group">
            <img
              src={logo}
              alt="IDC Tecnología — Factory Automation"
              width={1000}
              height={244}
              className={`h-[46px] sm:h-[54px] md:h-[62px] w-auto max-w-none object-contain transition-all duration-300 ${
                scrolled
                  ? "drop-shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
                  : "drop-shadow-[0_0_14px_rgba(120,170,255,0.55)]"
              } ${onDark ? "opacity-0" : "opacity-100"}`}
            />
            <img
              src={logoLight}
              alt=""
              aria-hidden="true"
              width={1000}
              height={244}
              className={`pointer-events-none absolute left-0 top-1/2 h-[46px] w-auto max-w-none -translate-y-1/2 object-contain transition-opacity duration-300 sm:h-[54px] md:h-[62px] ${
                onDark ? "opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Abrir menú"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:hidden ${
                  onDark
                    ? "text-white hover:bg-white/10"
                    : "text-foreground/80 hover:bg-foreground/5"
                }`}
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[min(88vw,360px)] flex-col border-border/60 bg-surface-elevated p-0 sm:max-w-[360px]"
            >
              <SheetHeader className="border-b border-border/60 px-6 py-5 text-left">
                <SheetTitle className="font-display text-xl">Menú</SheetTitle>
                <SheetDescription className="sr-only">
                  Navegación principal de IDC Tecnología
                </SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto px-4 py-4">
                <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
                  {NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                      activeProps={{ className: "bg-electric/10 text-primary" }}
                      inactiveProps={{
                        className: "text-foreground/80 hover:bg-foreground/5 hover:text-foreground",
                      }}
                      activeOptions={{ exact: item.to === "/" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-4 border-t border-border/60 pt-4">
                  <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Empresa
                  </p>
                  <nav aria-label="Empresa" className="flex flex-col gap-1">
                    {EMPRESA_ITEMS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          pathname === item.to
                            ? "bg-electric/10 text-primary"
                            : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="mt-6 px-2 pb-2">
                  <Button asChild variant="hero" size="lg" className="w-full">
                    <Link to="/contacto" onClick={() => setMobileOpen(false)}>
                      Solicitar presupuesto
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <nav className="hidden items-center gap-0.5 sm:gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-2 py-2 text-[11px] font-medium transition-colors duration-300 sm:px-3 sm:text-xs md:px-4 md:text-sm ${onDark ? "hover:bg-white/10" : "hover:bg-foreground/5"}`}
                activeProps={{ className: activeColor }}
                inactiveProps={{ className: linkColor }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}

            {/* Empresa dropdown */}
            <div className="relative" ref={empresaRef}>
              <button
                type="button"
                onClick={() => setEmpresaOpen((v) => !v)}
                onMouseEnter={() => setEmpresaOpen(true)}
                className={`flex items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium transition-colors duration-300 sm:px-3 sm:text-xs md:px-4 md:text-sm ${empresaActive ? `${activeColor} ${onDark ? "hover:bg-white/10" : "hover:bg-foreground/5"}` : linkColor}`}
                aria-haspopup="true"
                aria-expanded={empresaOpen}
              >
                Empresa
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    empresaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {empresaOpen && (
                <div
                  onMouseLeave={() => setEmpresaOpen(false)}
                  className="absolute left-1/2 top-full mt-2 w-56 -translate-x-1/2 rounded-xl border border-border/60 bg-surface-elevated/95 p-1.5 shadow-elevated backdrop-blur-md"
                >
                  {EMPRESA_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setEmpresaOpen(false)}
                      className={`block rounded-lg px-4 py-2.5 text-sm transition-colors hover:bg-electric/10 hover:text-primary ${
                        pathname === item.to
                          ? "bg-electric/10 text-primary"
                          : "text-foreground/80"
                      }`}
                      activeProps={{ className: "text-primary" }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="hero" size="default">
              <Link to="/contacto">Solicitar presupuesto</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
