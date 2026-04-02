import { brandSystems } from "@/constants/brand";

export default function Footer() {
  return (
    <footer className="border-t border-[#0D1B34]/8 bg-[#0A1427] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="text-xl font-semibold tracking-[0.28em] text-white">
            EI<span className="text-[#C68A2B]">X</span>OR
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
            Empresa de tecnologia especializada no desenvolvimento de sistemas independentes para
            segmentos específicos.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold text-white">Empresa</div>
          <div className="mt-4 grid gap-3 text-sm text-white/55">
            <a href="#empresa" className="transition hover:text-white">
              Sobre a EIXOR
            </a>
            <a href="#sistemas" className="transition hover:text-white">
              Como pensamos produto
            </a>
            <a href="#expansao" className="transition hover:text-white">
              Expansão
            </a>
            <a href="#contato" className="transition hover:text-white">
              Contato
            </a>
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-white">Sistemas</div>
          <div className="mt-4 grid gap-3 text-sm text-white/55">
            <a href={brandSystems.featured.href} className="transition hover:text-white">
              EIXOR Barber
            </a>
            {brandSystems.pipeline.map((system) => (
              <a key={system.name} href="#" className="transition hover:text-white">
                {system.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
