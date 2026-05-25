import { createFileRoute } from "@tanstack/react-router";
import heroShoe from "@/assets/hero-shoe.jpg";
import logo from "@/assets/logo.png";
import shoe1 from "@/assets/shoe-1.jpg";
import shoe2 from "@/assets/shoe-2.jpg";
import shoe3 from "@/assets/shoe-3.jpg";
import shoe4 from "@/assets/shoe-4.jpg";
import { Customizer } from "@/components/Customizer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const Route = createFileRoute("/")({
  component: Index,
});

const PRESETS = [
  { img: shoe1, name: "Estilo Sencillo", price: "$40" },
  { img: shoe2, name: "Oscuro con detalles", price: "$40" },
  { img: shoe3, name: "Premiun", price: "$85" },
  { img: shoe4, name: "Graffiti Art", price: "$60" },
];

const INSTAGRAM = "https://instagram.com/steparquitoecc";
const TIKTOK = "https://tiktok.com/@steparquitoecc";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <a href="#top" className="flex items-center gap-3 font-display font-bold text-xl">
            <img src={logo} alt="StepArt Custom" width={44} height={44} className="h-11 w-11 rounded-full ring-2 ring-primary/30" />
            <span className="hidden sm:flex flex-col leading-tight">
              <span>StepArt</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">Custom · Quito</span>
            </span>
          </a>
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li><a href="#personaliza" className="hover:text-primary transition">Personaliza</a></li>
            <li><a href="#modelos" className="hover:text-primary transition">Modelos</a></li>
            <li><a href="#nosotros" className="hover:text-primary transition">Nosotros</a></li>
            <li><a href="#redes" className="hover:text-primary transition">Redes</a></li>
          </ul>
          <a href="#personaliza" className="hidden sm:inline-flex rounded-xl bg-gradient-accent px-4 py-2 text-sm font-semibold text-white shadow-glow hover:scale-[1.03] transition">
            Diseñar
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-accent/40 blur-3xl animate-blob" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
          <div className="absolute top-1/3 right-1/4 h-60 w-60 rounded-full bg-accent/20 blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 lg:pt-20 lg:pb-32 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white border border-white/20">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Custom Sneaker · Quito EC
            </div>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.02] text-balance">
              Tus pasos, <span className="text-gradient">tu firma</span>.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl">
              StepArt es un taller de personalización de zapatillas urbanas. Pintamos a mano, ensamblamos y entregamos piezas únicas con estándar de marca premium.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#personaliza" className="rounded-2xl bg-gradient-accent px-7 py-4 text-base font-semibold text-white shadow-premium hover:scale-[1.03] transition-transform">
                Personalizar ahora →
              </a>
              <a href="#modelos" className="rounded-2xl bg-white/10 backdrop-blur px-7 py-4 text-base font-semibold text-white border border-white/30 hover:bg-white/20 transition">
                Ver catálogo
              </a>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { n: "+500", l: "Pares únicos" },
                { n: "100%", l: "Hecho a mano" },
                { n: "5★", l: "Calidad premium" },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-primary/60 pl-3">
                  <dt className="text-2xl font-bold font-display">{s.n}</dt>
                  <dd className="text-xs uppercase tracking-wider text-white/60">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-0 -m-10 bg-gradient-accent opacity-30 blur-3xl rounded-full" />
            <div className="relative aspect-square animate-float">
              <img
                src={heroShoe}
                alt="Zapatilla urbana personalizada StepArt"
                width={1280}
                height={1280}
                className="w-full h-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
              />
            </div>
            <img
              src={logo}
              alt=""
              aria-hidden
              className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full ring-4 ring-white/20 shadow-premium hidden md:block"
            />
          </div>
        </div>

        {/* Marquee strip */}
        <div className="relative border-y border-white/10 bg-black/20 backdrop-blur py-4 overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap text-sm uppercase tracking-[0.3em] text-white/60 font-semibold animate-[blob_30s_linear_infinite]">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12">
                <span>✦ Hecho a mano</span>
                <span>✦ Pintura acrílica premium</span>
                <span>✦ Envíos a todo Ecuador</span>
                <span>✦ Diseños únicos</span>
                <span>✦ Garantía StepArt</span>
                <span>✦ Quito · Ecuador</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CUSTOMIZER */}
      <section id="personaliza" className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold">Personalización</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-balance">
              Diseña tus zapatillas en vivo
            </h2>
            <p className="mt-4 text-muted-foreground">
              Cambia colores del cuerpo y los detalles. Cuando estés listo, envíanos tu diseño por WhatsApp.
            </p>
          </div>
          <Customizer />
        </div>
      </section>

      {/* PRESETS */}
      <section id="modelos" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold">Catálogo</p>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">Estilos ya creados</h2>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Modelos listos para llevar — o úsalos como base para tu diseño.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRESETS.map((p, i) => (
              <article
                key={p.name}
                className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden bg-gradient-soft">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg">{p.name}</h3>
                  <span className="font-semibold text-primary">{p.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="nosotros" className="py-20 lg:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold">Nosotros</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-balance">
              Arte urbano hecho a mano en Quito.
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground text-lg">
              <p>
                StepArt nació de la calle, del color y de la idea de que cada par de zapatillas debe contar una historia: la tuya.
              </p>
              <p>
                Trabajamos pieza por pieza, pintando, ensamblando y cuidando cada detalle para entregarte un producto único que refleje tu estilo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { n: "+500", l: "Diseños únicos" },
              { n: "100%", l: "Hecho a mano" },
              { n: "3-5", l: "Días de entrega" },
              { n: "UIO", l: "Base en Quito" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-secondary p-6 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-primary font-display">{s.n}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section id="redes" className="py-20 lg:py-28 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-white blur-3xl animate-blob" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/80 font-semibold">Síguenos</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white text-balance">
            Únete a la comunidad StepArt
          </h2>
          <p className="mt-4 text-white/85 max-w-xl mx-auto">
            Cada semana subimos nuevos diseños
          </p>

          <div className="mt-10 flex flex-wrap gap-5 justify-center">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-semibold text-foreground shadow-card hover:scale-105 transition-transform"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.25.07 1.62.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.25.06-1.62.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.23 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.77 2.2 12 2.2zm0 2c-3.17 0-3.5 0-4.74.07-1.07.05-1.65.23-2.04.38-.51.2-.88.44-1.26.82-.38.38-.62.75-.82 1.26-.15.39-.33.97-.38 2.04C2.7 8.5 2.7 8.83 2.7 12s0 3.5.07 4.74c.05 1.07.23 1.65.38 2.04.2.51.44.88.82 1.26.38.38.75.62 1.26.82.39.15.97.33 2.04.38C8.5 21.3 8.83 21.3 12 21.3s3.5 0 4.74-.07c1.07-.05 1.65-.23 2.04-.38.51-.2.88-.44 1.26-.82.38-.38.62-.75.82-1.26.15-.39.33-.97.38-2.04.07-1.24.07-1.57.07-4.74s0-3.5-.07-4.74c-.05-1.07-.23-1.65-.38-2.04a3.4 3.4 0 00-.82-1.26 3.4 3.4 0 00-1.26-.82c-.39-.15-.97-.33-2.04-.38C15.5 4.2 15.17 4.2 12 4.2zm0 3.4a4.4 4.4 0 110 8.8 4.4 4.4 0 010-8.8zm0 2a2.4 2.4 0 100 4.8 2.4 2.4 0 000-4.8zm5.6-2.2a1 1 0 110 2 1 1 0 010-2z"/></svg>
              <span className="text-left leading-tight">
                <span className="block text-xs uppercase tracking-wider text-muted-foreground">Instagram</span>
                @steparquitoecc
              </span>
            </a>

            <a
              href={TIKTOK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl bg-foreground px-7 py-4 font-semibold text-background shadow-card hover:scale-105 transition-transform"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M19.6 6.3a5.3 5.3 0 01-3.1-1 5.3 5.3 0 01-2.1-3.3h-3.2v13.2a2.7 2.7 0 11-2.7-2.7c.3 0 .5 0 .8.1V9.4a6 6 0 00-.8-.1 5.9 5.9 0 105.9 5.9V8.6a8.5 8.5 0 005.2 1.8V7.2c-.1 0-.1 0 0 0z"/></svg>
              <span className="text-left leading-tight">
                <span className="block text-xs uppercase tracking-wider opacity-70">TikTok</span>
                @steparquitoecc
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-display font-bold text-xl">
            <img src={logo} alt="StepArt" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-primary/40" />
            <span>StepArt <span className="text-xs font-medium uppercase tracking-[0.2em] opacity-60">Custom</span></span>
          </div>
          <p className="text-sm opacity-70">© {new Date().getFullYear()} StepArt · Quito, Ecuador</p>
          <a href="https://wa.me/593991591044" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition">
            +593 99 159 1044
          </a>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
