'use client'

import { useMemo, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { formatIntBR, parseDigits } from '../../lib/formatters'
import { PHONE_WA_BASE } from '../../lib/config'
import WhatsAppLink from '../WhatsAppLink'

const BCB_ADMIN_RATE_REFERENCE = {
  imobiliario: { adminRate: 21.19, termMonths: 217, credit: 192_950 },
  automovel: { adminRate: 15.16, termMonths: 90, credit: 75_950 },
} as const
type ConsorcioSegment = keyof typeof BCB_ADMIN_RATE_REFERENCE
interface ConsorcioPlannerProps {
  initialSegment?: ConsorcioSegment
  lockSegment?: boolean
}

const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
const formatMonthlyRate = (value: number) =>
  value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 5,
  })

export default function ConsorcioPlanner({
  initialSegment = 'imobiliario',
  lockSegment = false,
}: ConsorcioPlannerProps) {
  const initialReference = BCB_ADMIN_RATE_REFERENCE[initialSegment]
  const [credit, setCredit] = useState<number>(initialReference.credit)
  const [termMonths, setTermMonths] = useState<number>(initialReference.termMonths)
  const [segment, setSegment] = useState<ConsorcioSegment>(initialSegment)
  const monthlyAdminRate = BCB_ADMIN_RATE_REFERENCE[segment].adminRate / termMonths

  const estimate = useMemo(() => {
    if (credit <= 0 || termMonths <= 0) return null
    const monthlyAdminFee = credit * (monthlyAdminRate / 100)
    return {
      monthlyAdminFee,
      monthly: credit / termMonths + monthlyAdminFee,
    }
  }, [credit, monthlyAdminRate, termMonths])

  const whatsappHref = estimate
    ? `${PHONE_WA_BASE}?text=${encodeURIComponent(
        `Olá! Fiz uma estimativa de consórcio ${segment === 'imobiliario' ? 'imobiliário' : 'de automóveis'} e gostaria de conversar. Carta de crédito: ${formatCurrency(credit)}; prazo: ${termMonths} meses; taxa de administração mensal equivalente: ${formatMonthlyRate(monthlyAdminRate)}% da carta; parcela-base estimada: ${formatCurrency(estimate.monthly)}.`,
      )}`
    : `${PHONE_WA_BASE}?text=${encodeURIComponent('Olá! Quero ajuda para entender uma proposta de consórcio.')}`

  return (
    <section className="grid gap-10 border border-gray-200 bg-white p-6 shadow-sm md:p-9 lg:grid-cols-[1.1fr_.9fr]">
      <div>
        <span className="section-label">Estimativa inicial</span>
        <h3 className="mt-3 text-2xl font-black text-dark md:text-3xl">Informe os dados da proposta</h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600">
          Se ainda não tiver uma proposta, usamos uma referência mensal calculada a partir da média do segmento e do prazo. O valor da carta e o prazo são editáveis.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {!lockSegment && <div className="sm:col-span-2">
            <label htmlFor="consorcio-segment" className="mb-2 block text-xs font-bold uppercase tracking-wider text-dark">
              Tipo de consórcio
            </label>
            <select
              id="consorcio-segment"
              value={segment}
              onChange={event => {
                const nextSegment = event.target.value as ConsorcioSegment
                setSegment(nextSegment)
                const reference = BCB_ADMIN_RATE_REFERENCE[nextSegment]
                setCredit(reference.credit)
                setTermMonths(reference.termMonths)
              }}
              className="w-full border border-gray-300 bg-gray-50 px-4 py-3 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="imobiliario">Imóvel</option>
              <option value="automovel">Automóvel</option>
            </select>
          </div>}

          <div>
            <label htmlFor="consorcio-credit" className="mb-2 block text-xs font-bold uppercase tracking-wider text-dark">
              Carta de crédito
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">R$</span>
              <input
                id="consorcio-credit"
                type="text"
                inputMode="numeric"
                value={formatIntBR(credit)}
                onChange={event => setCredit(parseDigits(event.target.value))}
                className="w-full border border-gray-300 bg-gray-50 py-3 pl-11 pr-4 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="consorcio-term" className="mb-2 block text-xs font-bold uppercase tracking-wider text-dark">
              Prazo do grupo
            </label>
            <div className="relative">
              <input
                id="consorcio-term"
                type="number"
                min={1}
                max={360}
                value={termMonths}
                onChange={event => setTermMonths(Math.min(360, Math.max(1, parseDigits(event.target.value))))}
                className="w-full border border-gray-300 bg-gray-50 px-4 py-3 pr-20 text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500">meses</span>
            </div>
          </div>

        </div>
        <p className="mt-4 text-xs leading-5 text-gray-500">
          Taxa mensal equivalente: {formatMonthlyRate(monthlyAdminRate)}% da carta por mês. Referência média dos grupos de {segment === 'imobiliario' ? 'imóveis' : 'automóveis'} formados nos 12 meses até junho de 2026; a taxa real varia conforme o grupo e a administradora.{' '}
          <a
            href="https://dadosabertos.bcb.gov.br/dataset/dados-agregados-do-segmento-de-consorcios"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary underline"
          >
            Fonte: Banco Central do Brasil
          </a>
        </p>
      </div>

      <div className="flex flex-col justify-center bg-dark p-6 text-white md:p-8">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-white/60">Parcela-base estimada</p>
        <div aria-live="polite" aria-atomic="true">
          {estimate ? (
            <>
              <p className="mt-3 text-4xl font-black text-white md:text-5xl">{formatCurrency(estimate.monthly)}</p>
              <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Crédito</dt>
                  <dd className="font-semibold">{formatCurrency(credit)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Taxa admin. equivalente/mês</dt>
                  <dd className="font-semibold">{formatMonthlyRate(monthlyAdminRate)}%</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Administração estimada/mês</dt>
                  <dd className="font-semibold">{formatCurrency(estimate.monthlyAdminFee)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Prazo</dt>
                  <dd className="font-semibold">{termMonths} meses</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="mt-3 text-sm leading-6 text-white/70">
              Altere o valor da carta ou o prazo para ver a estimativa.
            </p>
          )}
        </div>
        <p className="mt-5 text-xs leading-5 text-white/55">
          Estimativa mensal de referência. Não inclui fundo de reserva, seguros, reajustes ou cobranças específicas; a parcela real segue o contrato e pode variar durante o grupo.
        </p>
        <WhatsAppLink
          href={whatsappHref}
          source="consorcio-simulador"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:bg-primary/90"
        >
          <FaWhatsapp size={17} aria-hidden="true" /> Conversar sobre esta estimativa
        </WhatsAppLink>
      </div>
    </section>
  )
}
