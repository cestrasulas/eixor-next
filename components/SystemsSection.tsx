import { SectionLabel, SecondaryButton } from "./ui";
import { brandSystems } from "@/constants/brand";

export default function SystemsSection() {
  return (
    <section id="sistemas" className="border-t border-[#0D1B34]/8">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-4xl">
          <SectionLabel>sistemas</SectionLabel>
          <h2
            className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#0D1B34] md:text-6xl"
            style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
          >
            Um portfólio em expansão, com produtos independentes.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="relative overflow-hidden rounded-[34px] border border-[#0D1B34]/10 bg-[#0D1B34] p-8 text-white shadow-[0_24px_70px_rgba(13,27,52,0.16)]">
            <div
              className="absolute right-[-40px] top-[-40px] h-48 w-48 rounded-full"
              style={{
                background: `${brandSystems.featured.accent}22`,
                filter: "blur(10px)",
              }}
            />

            <div className="relative max-w-xl">
              <div className="inline-flex rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/75">
                {brandSystems.featured.status}
              </div>

              <h3
                className="mt-6 text-3xl font-semibold tracking-[-0.04em]"
                style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
              >
                {brandSystems.featured.name}
              </h3>

              <p className="mt-5 text-base leading-8 text-white/75">
                {brandSystems.featured.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-white/45">
                <span>agenda</span>
                <span>caixa</span>
                <span>clientes</span>
                <span>operação</span>
              </div>

              <a
                href={brandSystems.featured.href}
                className="mt-10 inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-medium text-[#0D1B34] transition hover:translate-y-[-1px] hover:opacity-90"
              >
                Acessar sistema
              </a>
            </div>
          </article>

          <div className="rounded-[34px] border border-[#0D1B34]/10 bg-white/55 p-6">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#7F8A99]">Em desenvolvimento</div>
            <div className="mt-6 grid gap-4">
              {brandSystems.pipeline.map((system) => (
                <article
                  key={system.name}
                  className="rounded-[22px] border border-[#0D1B34]/8 bg-[#F8F5EF] p-5 transition hover:border-[#0D1B34]/18 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#0D1B34]">{system.name}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#556274]">{system.description}</p>
                    </div>
                    <span
                      className="mt-1 h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: system.accent }}
                    />
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-[0.2em] text-[#7F8A99]">
                    {system.status}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[30px] border border-dashed border-[#0D1B34]/16 bg-white/40 p-8">
          <div className="max-w-2xl">
            <SectionLabel>expansão</SectionLabel>
            <h3
              className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#0D1B34]"
              style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
            >
              Novos segmentos continuam no radar da EIXOR.
            </h3>
            <p className="mt-4 text-base leading-8 text-[#526174]">
              Avaliamos mercados onde o software genérico falha e identificamos contextos com potencial
              para novas verticais independentes.
            </p>
            <div className="mt-8">
              <SecondaryButton href="#contato">Entrar em contato</SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
