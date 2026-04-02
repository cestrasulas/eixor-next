import { PrimaryButton } from "./ui";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#0D1B34]/8 bg-[#F5F1EA]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <div className="text-xl font-semibold tracking-[0.28em] text-[#0D1B34]">
            EI<span className="text-[#C68A2B]">X</span>OR
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-[#556274] md:flex">
          <a href="#empresa" className="transition hover:text-[#0D1B34]">
            Empresa
          </a>
          <a href="#sistemas" className="transition hover:text-[#0D1B34]">
            Sistemas
          </a>
          <a href="#expansao" className="transition hover:text-[#0D1B34]">
            Expansão
          </a>
          <a href="#contato" className="transition hover:text-[#0D1B34]">
            Contato
          </a>
        </nav>

        <PrimaryButton href="#contato">Falar com a EIXOR</PrimaryButton>
      </div>
    </header>
  );
}
