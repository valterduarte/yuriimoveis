'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export function ConsorcioBanner() {
  const [imgError, setImgError] = useState({
    imovel: false,
    veiculos: false,
  })

  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#111214] text-white shadow-xl">
      {/* Faixa diagonal vermelha só no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[34%] bg-[#c81018] [clip-path:polygon(38%_0,100%_0,100%_100%,0_100%)]"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-12">
        {/* Coluna esquerda: texto */}
        <div className="space-y-4 lg:col-span-5">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
              Planeje sua próxima conquista
            </span>
            <div className="h-1 w-10 bg-[#c81018]" />
          </div>

          <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
            Conquiste seu próximo{' '}
            <span className="text-[#c81018]">imóvel ou veículo</span> com
            planejamento
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Uma alternativa para organizar seus planos, com parcelas que cabem
            no seu orçamento. Sem juros, com taxa de administração.
          </p>

          <div className="pt-2">
            <Link
              href="/consorcio"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#c81018] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#a60d14]"
            >
              Conhecer consórcios
              <span aria-hidden="true" className="text-base leading-none">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Coluna direita: 2 cards com pílula branca flutuante */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {/* Card Imobiliário */}
          <Link
            href="/consorcio-imobiliario"
            className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-3 shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-2xl sm:h-72"
          >
            {!imgError.imovel && (
              <Image
                src="/images/consorcio-imovel.jpg"
                alt="Consórcio imobiliário"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                onError={() =>
                  setImgError((prev) => ({ ...prev, imovel: true }))
                }
                className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3.5 text-zinc-900 shadow-md">
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-[#c81018]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5 10v10h14V10" />
                  <path d="M9 20v-6h6v6" />
                </svg>
                <span className="text-sm font-bold">Consórcio imobiliário</span>
              </div>
              <span
                aria-hidden="true"
                className="text-lg font-bold text-[#c81018] transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>

          {/* Card Veículos */}
          <Link
            href="/consorcio-veiculos"
            className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black p-3 shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-2xl sm:h-72"
          >
            {!imgError.veiculos && (
              <Image
                src="/images/consorcio-veiculos.jpg"
                alt="Consórcio de veículos"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                onError={() =>
                  setImgError((prev) => ({ ...prev, veiculos: true }))
                }
                className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3.5 text-zinc-900 shadow-md">
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-[#c81018]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
                <span className="text-sm font-bold">Consórcio de veículos</span>
              </div>
              <span
                aria-hidden="true"
                className="text-lg font-bold text-[#c81018] transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ConsorcioBanner
