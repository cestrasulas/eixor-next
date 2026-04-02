import { SectionLabel } from "./ui";

export default function ContactSection() {
  return (
    <section id="contato" className="border-t border-[#0D1B34]/8 bg-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 rounded-[36px] border border-[#0D1B34]/10 bg-white/65 p-8 shadow-[0_24px_60px_rgba(13,27,52,0.06)] md:p-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionLabel>contato institucional</SectionLabel>
            <h2
              className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-[#0D1B34]"
              style={{ fontFamily: "var(--font-space), Inter, sans-serif" }}
            >
              Fale com a EIXOR.
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-[#526174]">
              Para contato institucional, parcerias, interesse comercial ou novos segmentos.
            </p>
            <div className="mt-8 space-y-2 text-sm text-[#6D7A8D]">
              <div>contato@eixor.com.br</div>
              <div>Brasil — atendimento em português</div>
            </div>
          </div>

          <form className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-[#556274]">Nome</label>
              <input
                className="w-full rounded-2xl border border-[#0D1B34]/10 bg-white px-4 py-3 text-[#0D1B34] outline-none transition placeholder:text-[#8C97A5] focus:border-[#0D1B34]/24"
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-[#556274]">E-mail</label>
              <input
                className="w-full rounded-2xl border border-[#0D1B34]/10 bg-white px-4 py-3 text-[#0D1B34] outline-none transition placeholder:text-[#8C97A5] focus:border-[#0D1B34]/24"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-[#556274]">Empresa / estabelecimento</label>
              <input
                className="w-full rounded-2xl border border-[#0D1B34]/10 bg-white px-4 py-3 text-[#0D1B34] outline-none transition placeholder:text-[#8C97A5] focus:border-[#0D1B34]/24"
                placeholder="Nome do seu negócio"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-[#556274]">Assunto</label>
              <select className="w-full rounded-2xl border border-[#0D1B34]/10 bg-white px-4 py-3 text-[#0D1B34] outline-none transition focus:border-[#0D1B34]/24">
                <option>Interesse comercial</option>
                <option>Parceria</option>
                <option>Novo sistema</option>
                <option>Contato institucional</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-[#556274]">Mensagem</label>
              <textarea
                rows={5}
                className="w-full rounded-2xl border border-[#0D1B34]/10 bg-white px-4 py-3 text-[#0D1B34] outline-none transition placeholder:text-[#8C97A5] focus:border-[#0D1B34]/24"
                placeholder="Descreva o que você precisa"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center rounded-full bg-[#0D1B34] px-6 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px] hover:bg-[#13284C]"
              >
                Enviar mensagem
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
