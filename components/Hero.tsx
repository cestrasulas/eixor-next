import { MarkGrid, SectionLabel, PrimaryButton, SecondaryButton } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <MarkGrid />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-32 lg:pt-32">
        <div className="relative z-10 max-w-3xl">
          <SectionLabel>empresa de tecnologia orientada por verticais</SectionLabel>

          <h1
            className="mt-8 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-[#0D1B34] md:text-7xl"
            style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
          >
            Cada operação exige um sistema próprio.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#4F5D70] md:text-xl">
            A EIXOR desenvolve sistemas independentes para mercados que não funcionam com soluções
            genéricas.
          </p>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[#6D7A8D]">
            Cada produto nasce com identidade própria, banco próprio, lógica própria e autonomia
            operacional.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="#sistemas">Ver sistemas</PrimaryButton>
            <SecondaryButton href="#empresa">Sobre a empresa</SecondaryButton>
          </div>
        </div>

        <div className="relative z-10 flex items-end lg:justify-end">
          <div className="w-full max-w-xl rounded-[36px] border border-[#0D1B34]/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.35))] p-8 shadow-[0_30px_80px_rgba(13,27,52,0.08)] backdrop-blur">
            <div className="grid gap-8">
              <div>
                <div className="text-[11px] uppercase tracking-[0.26em] text-[#6D7A8D]">Estrutura</div>
                <div
                  className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0D1B34]"
                  style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
                >
                  Empresa, produtos e expansão.
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[24px] border border-[#0D1B34]/8 bg-white/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#6D7A8D]">Empresa</div>
                  <p className="mt-3 text-sm leading-7 text-[#4F5D70]">
                    A EIXOR dá forma institucional a um portfólio de sistemas especializados.
                  </p>
                </div>
                <div className="rounded-[24px] border border-[#0D1B34]/8 bg-white/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#6D7A8D]">Produtos</div>
                  <p className="mt-3 text-sm leading-7 text-[#4F5D70]">
                    Cada vertical evolui com autonomia técnica, operacional e de marca.
                  </p>
                </div>
                <div className="rounded-[24px] border border-[#0D1B34]/8 bg-white/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#6D7A8D]">Expansão</div>
                  <p className="mt-3 text-sm leading-7 text-[#4F5D70]">
                    Novos sistemas surgem de mercados reais, não de reaproveitamento vazio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
