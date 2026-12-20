import Link from 'next/link'
import { FiArrowRight, FiHome, FiTruck } from 'react-icons/fi'

const CONSORCIO_OPTIONS = [
  {
    href: '/consorcio#imobiliario',
    title: 'Consórcio imobiliário',
    icon: FiHome,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
    alt: 'Casa moderna com arquitetura contemporânea',
  },
  {
    href: '/consorcio#veiculos',
    title: 'Consórcio de veículos',
    icon: FiTruck,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85',
    alt: 'Carro moderno em destaque',
  },
]

export default function ConsorcioBanner() {
  return (
    <section aria-labelledby="consorcio-banner-heading" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-xl bg-dark text-white shadow-lg">
          <div className="absolute inset-y-0 right-0 w-1/3 bg-primary skew-x-[-18deg] translate-x-20 hidden lg:block" aria-hidden="true" />
          <div className="relative grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-center p-6 md:p-10">
            <div className="reveal">
              <span className="block text-white uppercase tracking-[0.2em] text-xs font-bold mb-3">Planeje sua próxima conquista</span>
              <span className="block h-1.5 w-14 bg-primary mb-5" aria-hidden="true" />
              <h2 id="consorcio-banner-heading" className="text-3xl md:text-4xl font-black leading-tight mb-4">
                Conquiste seu próximo <span className="text-primary">imóvel ou veículo</span> com planejamento
              </h2>
              <p className="text-white/75 text-sm md:text-base leading-relaxed max-w-xl mb-7">
                Uma alternativa para organizar seus planos, com parcelas que cabem no seu orçamento e sem juros — com taxa de administração.
              </p>
              <Link href="/consorcio" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 font-bold uppercase tracking-wider text-xs hover:bg-[#9c1c1f] transition-colors">
                Conhecer consórcios <FiArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 reveal">
              {CONSORCIO_OPTIONS.map(({ href, title, icon: Icon, image, alt }) => (
                <Link key={href} href={href} className="group relative min-h-[220px] md:min-h-[260px] overflow-hidden rounded-lg border border-white/20 bg-white/10">
                  <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-md bg-white px-4 py-3 text-dark shadow-md">
                    <Icon size={25} className="shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-xs md:text-sm font-extrabold leading-tight">{title}</span>
                    <FiArrowRight size={15} className="ml-auto shrink-0 text-primary" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
