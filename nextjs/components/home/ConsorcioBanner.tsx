import Link from 'next/link'
import { FiArrowRight, FiHome, FiTruck } from 'react-icons/fi'

export default function ConsorcioBanner() {
  return (
    <section aria-labelledby="consorcio-banner-heading" className="py-16 bg-dark text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div className="reveal">
            <span className="section-label text-primary">Planeje sua próxima conquista</span>
            <h2 id="consorcio-banner-heading" className="text-3xl md:text-4xl font-black uppercase leading-tight mb-4">
              Seu próximo imóvel ou veículo começa com planejamento
            </h2>
            <p className="text-white/75 text-sm leading-relaxed max-w-2xl mb-8">
              Conheça o consórcio, entenda como funciona a contemplação e avalie se essa modalidade faz sentido para seus objetivos.
            </p>
            <Link href="/consorcio" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 font-bold uppercase tracking-wider text-xs hover:bg-primary/90 transition-colors">
              Conhecer consórcios <FiArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 reveal">
            <Link href="/consorcio#imobiliario" className="group border border-white/15 bg-white/5 p-6 hover:border-primary hover:bg-white/10 transition-colors">
              <FiHome size={28} className="text-primary mb-5" aria-hidden="true" />
              <h3 className="font-bold text-sm uppercase tracking-wide mb-2">Consórcio imobiliário</h3>
              <p className="text-xs text-white/65 leading-relaxed">Planeje a compra de uma casa, apartamento ou terreno.</p>
            </Link>
            <Link href="/consorcio#veiculos" className="group border border-white/15 bg-white/5 p-6 hover:border-primary hover:bg-white/10 transition-colors">
              <FiTruck size={28} className="text-primary mb-5" aria-hidden="true" />
              <h3 className="font-bold text-sm uppercase tracking-wide mb-2">Consórcio de veículos</h3>
              <p className="text-xs text-white/65 leading-relaxed">Conheça uma alternativa para planejar carro ou moto.</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
