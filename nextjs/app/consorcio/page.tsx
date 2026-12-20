import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight, FiCheckCircle, FiHome, FiTruck } from 'react-icons/fi'
import { SITE_URL, PHONE_WA_BASE, PHONE_DISPLAY } from '../../lib/config'
import { buildArticleSchema, buildBreadcrumb, buildFaqPageSchema } from '../../lib/jsonLd'
import { buildPageMetadata } from '../../lib/seo'
import WhatsAppLink from '../../components/WhatsAppLink'

const PAGE_URL = `${SITE_URL}/consorcio`
const TITLE = 'Consórcio imobiliário e de veículos | Corretor Yuri'
const DESCRIPTION = 'Entenda como funciona o consórcio imobiliário e de veículos, contemplação por sorteio ou lance, diferenças para financiamento e pontos para avaliar antes de contratar.'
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
  { question: 'O que é consórcio?', answer: 'Consórcio é uma modalidade de compra planejada em grupo, na qual os participantes contribuem mensalmente para formar um fundo comum. A utilização do crédito depende da contemplação e do cumprimento das regras e exigências previstas no contrato.' },
  { question: 'Consórcio é igual a financiamento?', answer: 'Não. No financiamento, a instituição concede crédito conforme aprovação e o comprador paga a dívida com juros e demais custos. No consórcio, os participantes contribuem para um fundo comum e a carta de crédito é disponibilizada após contemplação, seguindo o contrato. A modalidade adequada depende do objetivo, prazo e orçamento.' },
  { question: 'Como acontece a contemplação?', answer: 'A contemplação pode ocorrer por sorteio ou por lance, conforme as regras do grupo e do contrato. A oferta de lance não garante contemplação, e o sorteio não permite prever uma data.' },
  { question: 'É possível ser contemplado logo no início?', answer: 'Pode acontecer, mas não há garantia de contemplação em uma data específica. Antes de contratar, considere que você pode precisar esperar e mantenha o planejamento compatível com essa possibilidade.' },
  { question: 'Quando posso usar a carta de crédito?', answer: 'Após a contemplação, a administradora verifica documentação, garantias e demais condições contratuais. A liberação e o uso do crédito dependem dessa análise e das regras aplicáveis.' },
  { question: 'O consórcio tem juros ou outras cobranças?', answer: 'O consórcio normalmente não tem juros de financiamento, mas pode incluir taxa de administração, fundo de reserva, seguros e outros valores previstos no contrato. Compare o custo total e as condições antes de decidir.' },
  { question: 'Como saber se cabe no meu orçamento?', answer: 'Avalie a parcela atual, possíveis reajustes, duração do grupo, taxas, reserva financeira e a incerteza do momento da contemplação. Não comprometa recursos essenciais nem contrate com base em promessa de contemplação garantida.' },
]

const breadcrumbJsonLd = buildBreadcrumb([
  { name: 'Início', path: '/' },
  { name: 'Consórcio', path: '/consorcio' },
])
const articleJsonLd = buildArticleSchema({ headline: TITLE, description: DESCRIPTION, url: PAGE_URL })
const faqJsonLd = buildFaqPageSchema(FAQS)

export default function ConsorcioPage() {
  return (
    <main className="bg-white pb-16 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-dark text-white">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:py-24">
          <nav className="mb-10 flex items-center gap-2 text-xs text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Início</Link><span aria-hidden="true">/</span>
            <span className="font-semibold text-white" aria-current="page">Consórcio</span>
          </nav>
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="section-label text-primary">Planeje sua próxima conquista</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-[1.08] tracking-tight md:text-6xl">Consórcio para realizar seus <span className="text-primary">planos.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg">Entenda como funciona o consórcio de imóveis e veículos, conheça os pontos importantes e avalie se essa modalidade faz sentido para o seu momento.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppLink href={WA_HREF} source="consorcio-hero" target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-3"><FaWhatsapp size={18} aria-hidden="true" /> Fale com o Yuri</WhatsAppLink>
                <a href="#opcoes" className="btn-outline inline-flex items-center gap-3 border-white/40 text-white hover:border-white">Conheça as opções <FiArrowRight aria-hidden="true" /></a>
              </div>
              <p className="mt-5 text-xs text-white/50">Atendimento consultivo · Imóveis e veículos</p>
            </div>
            <div className="border-l-4 border-primary bg-white p-7 text-dark md:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Antes de contratar</p>
              <h2 className="mt-3 text-2xl font-black uppercase leading-tight md:text-3xl">Informação é parte do seu planejamento.</h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-gray-700">
                <li className="flex gap-3"><FiCheckCircle className="mt-1 shrink-0 text-primary" /> Compare parcelas, prazo e custo total.</li>
                <li className="flex gap-3"><FiCheckCircle className="mt-1 shrink-0 text-primary" /> Entenda as regras de sorteio e lance.</li>
                <li className="flex gap-3"><FiCheckCircle className="mt-1 shrink-0 text-primary" /> Planeje sem contar com uma data garantida.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="opcoes" className="scroll-mt-20 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl"><p className="section-label">Consórcio para diferentes objetivos</p><h2 className="section-title mt-3">O que você quer conquistar?</h2><p className="mt-4 leading-7 text-gray-600">Escolha seu objetivo e comece a entender as condições que devem fazer parte do seu planejamento.</p></div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <article id="imobiliario" className="flex flex-col border border-gray-200 p-7 transition hover:border-primary md:p-9">
              <FiHome className="text-primary" size={32} aria-hidden="true" /><p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Patrimônio</p><h3 className="mt-2 text-2xl font-black uppercase text-dark md:text-3xl">Consórcio imobiliário</h3><p className="mt-4 leading-7 text-gray-600">Planeje a compra de casa, apartamento, terreno ou outro imóvel permitido pelo contrato, com atenção ao crédito, prazo e custos.</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700"><li>• Avalie o valor de crédito necessário.</li><li>• Considere reajustes e taxas contratuais.</li><li>• Planeje considerando a espera pela contemplação.</li></ul>
              <Link href="/imoveis" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">Ver imóveis <FiArrowRight /></Link>
            </article>
            <article id="veiculos" className="flex flex-col border border-gray-200 p-7 transition hover:border-primary md:p-9">
              <FiTruck className="text-primary" size={32} aria-hidden="true" /><p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Mobilidade</p><h3 className="mt-2 text-2xl font-black uppercase text-dark md:text-3xl">Consórcio de veículos</h3><p className="mt-4 leading-7 text-gray-600">Organize a compra de carro ou moto escolhendo um plano compatível com seu orçamento e seus objetivos.</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700"><li>• Defina o crédito e o veículo desejado.</li><li>• Compare parcela, prazo e custo total.</li><li>• Confira as regras de contemplação.</li></ul>
              <a href={WA_HREF} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">Tire suas dúvidas <FiArrowRight /></a>
            </article>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-20 bg-gray-100 py-14 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl"><p className="section-label">Como funciona</p><h2 className="section-title mt-3">Do planejamento à contemplação</h2><p className="mt-4 leading-7 text-gray-600">Os participantes contribuem mensalmente para um fundo comum. A carta de crédito é disponibilizada após contemplação e análise das condições previstas no contrato.</p></div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Escolha o crédito e o prazo','Participe do grupo e das assembleias','Acompanhe sorteios ou avalie lances','Após contemplação, passe pela análise e use o crédito conforme o contrato'].map((item, i) => <div key={item} className="border-t-4 border-primary bg-white p-6"><span className="text-sm font-black text-primary">0{i + 1}</span><p className="mt-3 font-bold leading-6 text-dark">{item}</p></div>)}
          </div>
          <p className="mt-6 border-l-4 border-primary bg-white p-5 text-sm leading-6 text-gray-600"><strong className="text-dark">Atenção:</strong> não há garantia de contemplação imediata nem de prazo específico. A oferta de lance também não assegura contemplação.</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl"><p className="section-label">Compare antes de decidir</p><h2 className="section-title mt-3">Consórcio ou financiamento?</h2><p className="mt-4 leading-7 text-gray-600">A melhor opção depende do seu objetivo, do prazo e de quando você precisa do bem. Confira as condições reais antes de contratar.</p></div>
          <div className="mt-8 overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left text-sm"><caption className="sr-only">Comparação geral entre consórcio e financiamento. Condições variam conforme contrato e instituição.</caption><thead><tr className="bg-dark text-white"><th scope="col" className="p-4">Comparativo</th><th scope="col" className="p-4">Consórcio</th><th scope="col" className="p-4">Financiamento</th></tr></thead><tbody className="text-gray-700"><tr className="border-b"><th scope="row" className="p-4">Acesso ao bem</th><td className="p-4">Após contemplação e análise</td><td className="p-4">Após aprovação e contratação</td></tr><tr className="border-b bg-gray-50"><th scope="row" className="p-4">Prazo</th><td className="p-4">Sem data garantida</td><td className="p-4">Pode ser disponibilizado no início</td></tr><tr className="border-b"><th scope="row" className="p-4">Custos</th><td className="p-4">Taxa de administração e encargos</td><td className="p-4">Juros e demais custos do crédito</td></tr><tr className="border-b bg-gray-50"><th scope="row" className="p-4">Perfil</th><td className="p-4">Planejamento com flexibilidade de espera</td><td className="p-4">Quem precisa do bem e obtém aprovação</td></tr></tbody></table></div>
          <p className="mt-4 text-xs leading-5 text-gray-500">Comparação ilustrativa, não uma oferta financeira. Taxas, critérios e condições dependem da instituição e do contrato.</p>
        </div>
      </section>

      <section className="bg-gray-100 py-14 md:py-20"><div className="container mx-auto max-w-4xl px-6"><p className="section-label">Perguntas frequentes</p><h2 className="section-title mt-3">Tire suas dúvidas sobre consórcio</h2><div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">{FAQS.map(faq => <details key={faq.question} className="group bg-white px-5 py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-dark [&::-webkit-details-marker]:hidden">{faq.question}<span className="text-xl text-primary group-open:rotate-45">+</span></summary><p className="pt-4 text-sm leading-7 text-gray-600">{faq.answer}</p></details>)}</div></div></section>

      <section className="bg-primary py-12 text-white md:py-16"><div className="container mx-auto flex max-w-6xl flex-col gap-7 px-6 md:flex-row md:items-center md:justify-between"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-widest text-white/75">Vamos conversar</p><h2 className="mt-3 text-3xl font-black uppercase leading-tight md:text-4xl">Seu próximo passo começa com informação.</h2><p className="mt-4 leading-7 text-white/85">Tire suas dúvidas e avalie as possibilidades antes de tomar uma decisão.</p></div><WhatsAppLink href={WA_HREF} source="consorcio-cta" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-3 bg-white px-6 py-4 text-sm font-bold text-primary transition hover:bg-gray-100"><FaWhatsapp size={20} aria-hidden="true" /> {PHONE_DISPLAY}</WhatsAppLink></div></section>
    </main>
  )
}
