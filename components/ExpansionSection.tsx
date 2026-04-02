import { SectionLabel } from "./ui";
import { audiences } from "@/constants/brand";

export default function ExpansionSection() {
  return (
    <>
      <section id="expansao" className="border-t border-[#0D1B34]/8 bg-[#0D1B34] text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionLabel>visão de expansão</SectionLabel>
              <h2
                className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl"
                style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
              >
                Crescimento por contexto. Não por cópia.
              </h2>
            </div>
            <div>
              <p className="text-lg leading-8 text-white/72">
                Cada novo sistema nasce a partir de análise de segmento, operação específica e aderência
                real. Isso mantém a qualidade do portfólio e protege a identidade de cada vertical.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#0D1B34]/8">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionLabel>para quem a EIXOR existe</SectionLabel>
              <h2
                className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#0D1B34] md:text-5xl"
                style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
              >
                Construímos para quem precisa operar melhor, não apenas digitalizar.
              </h2>
            </div>
            <div className="grid gap-4">
              {audiences.map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-[#0D1B34]/8 bg-white/50 px-5 py-4 text-base leading-7 text-[#4F5D70]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
