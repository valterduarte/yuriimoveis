import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiHome, FiTruck } from 'react-icons/fi'

const OPTIONS = [
  {
    href: '/consorcio#imobiliario',
    title: 'Consórcio imobiliário',
    icon: FiHome,
    image: 'https://images.unsplash.com/photo-160058511?auto=format&fit=crop&w=900&q=80',
    alt: 'Casa moderna para consórcio imobiliário',
  },
  {
    href: '/consorcio#veiculos',
    title: 'Consórcio de veículos',
    icon: FiTruck,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
    alt: 'Veículo para consórcio de automóveis',
  },
]

export default function ConsorcioBanner() {
  return (
    <section aria-labelledby="consorcio-banner-heading" className="py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="relative isolate overflow-hidden rounded-xl bg-[#1a1a1a] text-white shadow-xl">
          <div
            className="absolute inset-y-0 right-0 -z-10 w-[30%] bg-[#af1e23] [clip-path:polygon(42%_0,100%_0,100%_100%,0_100%)]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 items-center gap-8 p-6 md:p-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-9">
            <div className="reveal">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-white">
                Planeje sua próxima conquista
              </span>
              <span className="mb-5 block h-1.5 w-14 bg-[#af1e23]" aria-hidden="true" />
              <h2
                id="consorcio-banner-heading"
                className="mb-4 text-3xl font-black leading-[1.08] md:text-4xl"
              >
                Conquiste seu próximo{' '}
                <span className="text-[#af1e23]">imóvel ou veículo</span> com planejamento
              </h2>
              <p className="mb-7 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                Uma alternativa para organizar seus planos, com parcelas que cabem no seu orçamento. Sem juros, com taxa de administração.
              </p>
              <Link
                href="/consorcio"
                className="inline-flex items-center gap-2 bg-[#af1e23] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#9c1c1f]"
              >
                Conhecer consórcios <FiArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="reveal grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OPTIONS.map(({ href, title, icon: Icon, image, alt }) => (
                <Link
                  key={href}
                  href={href}
                  className="group relative h-[210px] overflow-hidden rounded-lg border border-white/25 bg-[#292929] md:h-[240px]"
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex min-h-[52px] items-center gap-3 rounded-md bg-white px-3 py-3 text-[#1a1a1a] shadow-lg md:px-4">
                    <Icon size={24} className="shrink-0 text-[#af1e23]" aria-hidden="true" />
                    <span className="text-xs font-extrabold leading-tight md:text-sm">{title}</span>
                    <FiArrowRight size={15} className="ml-auto shrink-0 text-[#af1e23]" aria-hidden="true" />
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
