import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight, FiCheckCircle, FiHome, FiTruck } from 'react-icons/fi'
import { SITE_URL, PHONE_WA_BASE, PHONE_DISPLAY } from '../../lib/config'
import { buildArticleSchema, buildBreadcrumb, buildFaqPageSchema } from '../../lib/jsonLd'
import { buildPageMetadata } from '../../lib/seo'
import WhatsAppLink from '../../components/WhatsAppLink'

const PAGE_URL = `${SITE_URL}/consorcio`
const TITLE = 'Consórcio imobiliário e de veículos | Corretor Yuri'
const DESCRIPTION =
  'Entenda como funciona o consórcio imobiliário e de veículos, contemplação por sorteio ou lance, diferenças para financiamento e pontos para avaliar antes de contratar.'

const WA_TEXT = encodeURIComponent('Olá! Quero entender melhor como funciona o consórcio imobiliário ou de veículos.')
const WA_HREF = `${PHONE_WA_BASE}?text=${WA_TEXT}`

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  type: 'article',
  ogImageAlt: 'Guia sobre consórcio imobiliário e de veículos',
})

const FAQS = [
  {
    question: 'O que é consórcio?',
    answer: 'Consórcio é uma modalidade de compra planejada em grupo, na qual os participantes contribuem mensalmente para formar um fundo comum. A utilização do crédito depende da contemplação e do cumprimento das regras e exigências previstas no contrato.',
  },
  {
    question: 'Consórcio é igual a financiamento?',
    answer: 'Não. No financiamento, a instituição concede crédito conforme aprovação e o comprador paga a dívida com juros e demais custos. No consórcio, os participantes contribuem para um fundo comum e a carta de crédito é disponibilizada após contemplação, seguindo o contrato. A modalidade adequada depende do objetivo, prazo e orçamento.',
  },
  {
    question: 'Como acontece a contemplação?',
    answer: 'A contemplação pode ocorrer por sorteio ou por lance, conforme as regras do grupo e do contrato. A oferta de lance não garante contemplação, e o sorteio não permite prever uma data.',
  },
  {
    question: 'É possível ser contemplado logo no início?',
    answer: 'Pode acontecer, mas não há garantia de contemplação em uma data específica. Antes de contratar, considere que você pode precisar esperar e mantenha o planejamento compatível com essa possibilidade.',
  },
  {
    question: 'Quando posso usar a carta de crédito?',
    answer: 'Após a contemplação, a administradora verifica documentação, garantias e demais condições contratuais. A liberação e o uso do crédito dependem dessa análise e das regras aplicáveis.',
  },
  {
    question: 'O consórcio tem juros ou outras cobranças?',
    answer: 'O consórcio normalmente não tem juros de financiamento, mas pode incluir taxa de administração, fundo de reserva, seguros e outros valores previstos no contrato. Compare o custo total e as condições antes de decidir.',
  },
  {
    question: 'Como saber se cabe no meu orçamento?',
    answer: 'Avalie a parcela atual, possíveis reajustes, duração do grupo, taxas, reserva financeira e a incerteza do momento da contemplação. Não comprometa recursos essenciais nem contrate com base em promessa de contemplação garantida.',
  },
]

const breadcrumbJsonLd = buildBreadcrumb([
  { name: 'Início', path: '/' },
  { name: 'Consórcio', path: '/consorcio' },
])

const articleJsonLd = buildArticleSchema({
  headline: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
})

const faqJsonLd = buildFaqPageSchema(FAQS)

export default function ConsorcioPage() {
  return (
    <main className="min-h-screen pb-16 md:pb-0 bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-dark text-white py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Início</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Consórcio</span>
          </nav>
          <span className="uppercase tracking-widest text-xs font-bold text-primary mb-3 block">Compra planejada</span>
          <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight mb-5 max-w-4xl">
            Consórcio imobiliário e de veículos: planeje sua próxima conquista
          </h1>
          <p className="text-white/80 max-w-3xl text-base leading-relaxed mb-8">
            Entenda a modalidade, conheça as diferenças em relação ao financiamento e veja os pontos importantes para avaliar antes de assumir um compromisso de longo prazo.
          </p>
          <div className="flex flex-wrap gap-3">
            <WhatsAppLink
              href={WA_HREF}
              source="consorcio-hero"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
            >
              <FaWhatsapp size={18} aria-hidden="true" /> Tirar dúvidas no WhatsApp
            </WhatsAppLink>
            <a href="#como-funciona" className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 font-bold uppercase tracking-wider text-sm hover:bg-white/20 transition-colors">
              Como funciona <FiArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 max-w-5xl">
          <span className="section-label">Duas possibilidades</span>
          <h2 className="section-title mb-8">Qual conquista você está planejando?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article id="imobiliario" className="scroll-mt-24 border border-gray-200 p-7 md:p-8 bg-gray-50">
              <FiHome size={30} className="text-primary mb-5" aria-hidden="true" />
              <h3 className="text-xl font-black uppercase text-dark mb-3">Consórcio imobiliário</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-5">
                Uma alternativa de planejamento para quem pretende adquirir casa, apartamento, terreno ou outro imóvel permitido pelo contrato, sem depender de uma data certa de contemplação.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Avalie o crédito necessário e o prazo do grupo.</li>
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Confira reajustes, taxas e condições de uso da carta.</li>
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Planeje considerando a espera pela contemplação.</li>
              </ul>
              <Link href="/imoveis" className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mt-6 hover:underline">
                Explorar imóveis <FiArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
            <article id="veiculos" className="scroll-mt-24 border border-gray-200 p-7 md:p-8 bg-gray-50">
              <FiTruck size={30} className="text-primary mb-5" aria-hidden="true" />
              <h3 className="text-xl font-black uppercase text-dark mb-3">Consórcio de veículos</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-5">
                Uma opção para organizar a compra de carro ou moto, com crédito e regras definidos pelo plano contratado e uso após a contemplação e aprovação da documentação.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Defina o tipo de veículo e o valor de crédito.</li>
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Entenda a duração e o custo total do plano.</li>
                <li className="flex gap-2"><FiCheckCircle className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" /> Não conte com contemplação em prazo garantido.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-12 bg-gray-50 border-b border-gray-200 scroll-mt-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <span className="section-label">Etapas gerais</span>
          <h2 className="section-title mb-8">Como funciona um consórcio</h2>
          <ol className="space-y-6 text-sm text-gray-700 leading-relaxed">
            {[
              ['Escolha um plano', 'Compare valor de crédito, prazo, parcela, reajustes e todas as taxas previstas no contrato.'],
              ['Entre no grupo e contribua', 'As parcelas formam o fundo comum usado para contemplar participantes, conforme as regras da administradora.'],
              ['Acompanhe assembleias e contemplações', 'A contemplação pode ocorrer por sorteio ou lance, de acordo com o contrato. Não existe data garantida.'],
              ['Passe pela análise após contemplação', 'A administradora pode exigir documentos, análise de crédito e garantias antes de liberar o crédito.'],
              ['Utilize o crédito conforme as regras', 'Com a liberação, escolha o bem permitido pelo plano e siga os procedimentos da administradora.'],
            ].map(([title, description], index) => (
              <li key={title} className="flex gap-4">
                <span className="w-8 h-8 bg-primary text-white text-xs font-black flex items-center justify-center flex-shrink-0">{index + 1}</span>
                <div><h3 className="font-bold text-dark mb-1">{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <span className="section-label">Compare antes de decidir</span>
          <h2 className="section-title mb-6">Consórcio ou financiamento?</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-8">
            São modalidades diferentes. O consórcio pode atender quem consegue planejar a compra sem uma data certa; o financiamento pode ser mais adequado para quem precisa adquirir o bem agora e atende aos critérios de crédito. Compare custo total, prazo, disponibilidade do bem e riscos.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200">
              <caption className="sr-only">Comparação geral entre consórcio e financiamento. Condições dependem do contrato e da instituição.</caption>
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-600">
                <tr><th scope="col" className="px-4 py-3">Aspecto</th><th scope="col" className="px-4 py-3">Consórcio</th><th scope="col" className="px-4 py-3">Financiamento</th></tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-200"><th scope="row" className="px-4 py-3 text-left font-semibold">Acesso ao bem</th><td className="px-4 py-3">Após contemplação e análise</td><td className="px-4 py-3">Após aprovação e contratação</td></tr>
                <tr className="border-t border-gray-200"><th scope="row" className="px-4 py-3 text-left font-semibold">Momento de aquisição</th><td className="px-4 py-3">Sem data garantida</td><td className="px-4 py-3">Pode ser no início do contrato</td></tr>
                <tr className="border-t border-gray-200"><th scope="row" className="px-4 py-3 text-left font-semibold">Custos</th><td className="px-4 py-3">Taxas e encargos contratuais</td><td className="px-4 py-3">Juros e demais custos do crédito</td></tr>
                <tr className="border-t border-gray-200"><th scope="row" className="px-4 py-3 text-left font-semibold">Planejamento</th><td className="px-4 py-3">Exige flexibilidade no prazo</td><td className="px-4 py-3">Exige entrada, aprovação e capacidade de pagamento</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">Esta é uma comparação geral, não uma oferta. Taxas, critérios e condições variam conforme contrato e instituição.</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="section-label">Dúvidas frequentes</span>
          <h2 className="section-title mb-8">Perguntas sobre consórcio</h2>
          <div className="space-y-5">
            {FAQS.map(faq => (
              <article key={faq.question} className="bg-white border border-gray-200 p-5">
                <h3 className="text-sm font-bold text-dark mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-dark text-white">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">Quer entender se o consórcio faz sentido para você?</h2>
          <p className="text-white/80 leading-relaxed mb-8">
            Converse comigo para tirar dúvidas e organizar os próximos passos. Antes de contratar, confirme as condições, taxas e regras diretamente na proposta e no contrato da administradora.
          </p>
          <WhatsAppLink
            href={WA_HREF}
            source="consorcio-cta"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
          >
            <FaWhatsapp size={18} aria-hidden="true" /> {PHONE_DISPLAY}
          </WhatsAppLink>
        </div>
      </section>
    </main>
  )
}
