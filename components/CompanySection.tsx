import { SectionLabel } from "./ui";
import { principles, productLogic } from "@/constants/brand";

export default function CompanySection() {
  return (
    <>
      <section id="empresa" className="border-t border-[#0D1B34]/8">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-4xl">
            <SectionLabel>empresa</SectionLabel>
            <h2
              className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#0D1B34] md:text-6xl"
              style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
            >
              Uma empresa construída para desenvolver sistemas com lógica de negócio.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 border-t border-[#0D1B34]/18 pt-8 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} className="border-l border-[#0D1B34]/10 pl-5 md:pl-6">
                <div className="text-xs tracking-[0.22em] text-[#7F8A99]">{item.index}</div>
                <h3 className="mt-4 text-lg font-semibold text-[#0D1B34]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#526174]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#0D1B34]/8 bg-white/45">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionLabel>como pensamos produto</SectionLabel>
              <h2
                className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#0D1B34] md:text-5xl"
                style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
              >
                Produto não é interface. É estrutura.
              </h2>
            </div>

            <div className="grid gap-4">
              {productLogic.map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-[#0D1B34]/8 bg-[#F8F5EF] px-5 py-5 text-base text-[#4F5D70]"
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
