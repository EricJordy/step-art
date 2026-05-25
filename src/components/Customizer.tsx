import { useState } from "react";

type Part = "body" | "accent";

const PALETTE = [
  { name: "Teal", value: "#22d3ee" },
  { name: "Cian", value: "#06b6d4" },
  { name: "Violeta", value: "#a855f7" },
  { name: "Magenta", value: "#d946ef" },
  { name: "Navy", value: "#1e293b" },
  { name: "Blanco", value: "#ffffff" },
  { name: "Negro", value: "#0a0a0a" },
  { name: "Coral", value: "#fb7185" },
];

export function Customizer() {
  const [active, setActive] = useState<Part>("body");
  const [colors, setColors] = useState<Record<Part, string>>({
    body: "#ffffff",
    accent: "#a855f7",
  });

  const setColor = (c: string) => setColors((s) => ({ ...s, [active]: c }));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
      {/* Shoe preview */}
      <div className="relative aspect-square w-full max-w-xl mx-auto rounded-3xl bg-gradient-soft p-8 shadow-card overflow-hidden">
        <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full opacity-40 animate-blob" style={{ backgroundColor: colors.body }} />
        <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full opacity-30 animate-blob" style={{ backgroundColor: colors.accent, animationDelay: "3s" }} />

        <svg viewBox="0 0 400 260" className="relative h-full w-full drop-shadow-2xl">
          {/* Sole */}
          <path d="M30 200 Q40 230 90 235 L330 235 Q370 230 375 210 L375 195 L30 195 Z" fill="#ffffff" stroke="#171717" strokeWidth="2"/>
          {/* Body */}
          <path
            d="M40 195 Q40 130 100 110 L180 95 Q230 85 270 100 L320 120 Q360 135 365 175 L365 195 Z"
            fill={colors.body}
            stroke="#171717"
            strokeWidth="2.5"
            style={{ transition: "fill 0.4s ease" }}
          />
          {/* Toe cap */}
          <path d="M40 195 Q40 165 75 155 L120 150 L120 195 Z" fill={colors.accent} opacity="0.95" style={{ transition: "fill 0.4s ease" }}/>
          {/* Swoosh / accent stripe */}
          <path d="M150 175 Q220 120 320 140" stroke={colors.accent} strokeWidth="14" fill="none" strokeLinecap="round" style={{ transition: "stroke 0.4s ease" }}/>
          {/* Heel tab */}
          <rect x="335" y="115" width="30" height="25" rx="6" fill={colors.accent} style={{ transition: "fill 0.4s ease" }}/>
          {/* Laces */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={150 + i * 25} y1={140 - i * 4} x2={175 + i * 25} y2={155 - i * 3} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          ))}
          {/* Eyelets */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={150 + i * 25} cy={140 - i * 4} r="2.5" fill="#171717" />
          ))}
        </svg>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Vista previa
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary font-semibold">Paso 1</p>
          <h3 className="text-2xl font-bold mt-2">Elige la parte a personalizar</h3>
          <div className="mt-4 flex gap-3">
            {([
              { id: "body", label: "Cuerpo" },
              { id: "accent", label: "Logo / Detalles" },
            ] as { id: Part; label: string }[]).map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`flex-1 rounded-xl border-2 px-4 py-3 font-semibold transition-all ${
                  active === p.id
                    ? "border-primary bg-primary text-primary-foreground shadow-glow"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                {p.label}
                <span className="block text-xs font-normal opacity-70 mt-0.5">{colors[p.id]}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary font-semibold">Paso 2</p>
          <h3 className="text-2xl font-bold mt-2">Selecciona un color</h3>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {PALETTE.map((c) => (
              <button
                key={c.value}
                onClick={() => setColor(c.value)}
                aria-label={c.name}
                className={`group aspect-square rounded-2xl border-2 transition-all hover:scale-105 ${
                  colors[active] === c.value ? "border-foreground scale-105 shadow-card" : "border-transparent"
                }`}
                style={{ backgroundColor: c.value }}
              >
                <span className="block text-[10px] font-semibold text-center mt-[100%] -translate-y-5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: c.value === "#ffffff" || c.value === "#fde68a" || c.value === "#bef264" ? "#171717" : "#ffffff" }}>
                  {c.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <a
          href={`https://wa.me/593991591044?text=Hola%20StepArt%2C%20quiero%20personalizar%20unas%20zapatillas%20con%20cuerpo%20${encodeURIComponent(colors.body)}%20y%20detalles%20${encodeURIComponent(colors.accent)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full rounded-2xl bg-foreground px-6 py-4 text-base font-semibold text-background shadow-glow transition-transform hover:scale-[1.02]"
        >
          Pedir mi diseño por WhatsApp →
        </a>
      </div>
    </div>
  );
}
