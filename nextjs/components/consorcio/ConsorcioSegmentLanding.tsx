import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { PHONE_DISPLAY, PHONE_WA_BASE } from '../../lib/config'
import { buildBreadcrumb, buildFaqPageSchema } from '../../lib/jsonLd'
import WhatsAppLink from '../WhatsAppLink'
import ConsorcioPlanner from './ConsorcioPlanner'

type Segment = 'imobiliario' | 'veiculos'

const SEGMENT_CONTENT = {
  imobiliario: {
    label: 'Consórcio imobiliário',
    breadcrumb: 'Imobiliário',
    title: 'Consórcio imobiliário para planejar a compra do seu imóvel',
    intro:
      'Compare o valor da carta, o prazo e os custos do grupo. Simule uma parcela-base e entenda as regras antes de conversar sobre uma proposta.',
    question: 'Que projeto imobiliário você quer planejar?',
    uses: [
      {
        title: 'Comprar casa ou apartamento',
        description:
          'Avalie o crédito que pretende contratar e confira as condições para escolher um imóvel após a contemplação.',
      },
      {
        title: 'Comprar um terreno',
        description:
          'Verifique se o grupo permite o tipo de terreno desejado e quais documentos serão exigidos pela administradora.',
      },
      {
        title: 'Construir, reformar ou quitar',
        description:
          'Esses usos podem depender do contrato, da administradora e da documentação do imóvel. Confirme as regras antes de contratar.',
      },
    ],
    compareTitle: 'Quando o consórcio imobiliário pode fazer sentido?',
    compareText:
      'Pode ser uma alternativa para quem consegue planejar a compra e não depende de uma data certa para acessar o crédito. Se precisa comprar agora, compare também as condições de financiamento.',
    faqs: [
      {
        question: 'Posso usar o consórcio para comprar qualquer imóvel?',
        answer:
          'O imóvel precisa atender às categorias e condições previstas no contrato do grupo. Tipo, localização, documentação e análise da administradora podem influenciar a aprovação; confirme esses critérios na proposta.',
      },
      {
        question: 'Posso usar a carta para construir ou reformar?',
        answer:
          'Alguns grupos permitem construção ou reforma, mas as condições variam. Verifique no contrato quais usos são aceitos, quais documentos serão solicitados e como ocorre a liberação do crédito.',
      },
      {
        question: 'Consórcio imobiliário tem juros?',
        answer:
          'Não há juros de financiamento, mas há taxa de administração e podem existir fundo de reserva, seguro e reajustes previstos no contrato. Compare o custo total e a parcela ao longo do prazo.',
      },
      {
        question: 'Posso usar o FGTS no consórcio imobiliário?',
        answer:
          'O FGTS pode ser usado em algumas modalidades de consórcio imobiliário residencial, como lance, complemento da carta ou amortização e liquidação do saldo, desde que a pessoa e a operação atendam às regras vigentes. A finalidade e a administradora podem impor condições; confirme antes de incluir esse valor no seu plano.',
        sourceHref: 'https://www.caixaconsorcio.com.br/central-de-ajuda/posso-usar-meu-fgts/',
        sourceLabel: 'Consulte as regras de uso do FGTS na CAIXA Consórcio',
      },
      {
        question: 'Quando posso comprar o imóvel?',
        answer:
          'Depois da contemplação e da aprovação na análise documental e de crédito feita pela administradora. Sorteio e lance não garantem uma data específica para a contemplação.',
      },
    ],
    whatsappText:
      'Olá! Quero conversar sobre consórcio imobiliário. Estou planejando um imóvel e gostaria de entender carta de crédito, prazo, custos e regras do grupo.',
  },
  veiculos: {
    label: 'Consórcio de veículos',
    breadcrumb: 'Veículos',
    title: 'Consórcio de veículos para planejar carro, moto ou caminhão',
    intro:
      'Veja uma estimativa mensal e compare carta de crédito, prazo e custos. As regras para comprar um veículo dependem do grupo e da administradora.',
    question: 'Qual veículo você quer colocar nos seus planos?',
    uses: [
      {
        title: 'Comprar ou trocar de carro',
        description:
          'Considere o valor de crédito necessário, o prazo do grupo e a possibilidade de esperar a contemplação.',
      },
      {
        title: 'Planejar uma moto',
        description:
          'Confira quais categorias de motocicleta são aceitas e os critérios de ano e documentação para usar a carta.',
      },
      {
        title: 'Veículo de trabalho ou pesado',
        description:
          'Há grupos voltados a utilitários e veículos pesados. A disponibilidade e as condições variam entre administradoras.',
      },
    ],
    compareTitle: 'O consórcio de veículos combina com seu prazo?',
    compareText:
      'O consórcio pode servir para quem consegue planejar a compra sem uma data garantida para usar o crédito. Se precisa do veículo imediatamente, compare o custo e as condições de um financiamento.',
    faqs: [
      {
        question: 'Posso comprar veículo usado com a carta?',
        answer:
          'Isso depende das regras do grupo, incluindo categoria, idade do veículo, documentação e análise da administradora. Confira esses limites antes de escolher a carta.',
      },
      {
        question: 'Qual é o limite de idade para comprar um veículo usado?',
        answer:
          'Não há um limite único para todos os consórcios. A CAIXA Consórcio, por exemplo, informa limite de até 8 anos de fabricação para veículos leves; outros grupos podem aplicar critérios diferentes. Confira o regulamento antes de escolher o veículo.',
        sourceHref: 'https://www.caixaconsorcio.com.br/central-de-ajuda/posso-comprar-um-veiculo-usado-no-consorcio',
        sourceLabel: 'Veja o critério informado pela CAIXA Consórcio',
      },
      {
        question: 'O consórcio serve para carro, moto e caminhão?',
        answer:
          'Existem grupos para diferentes categorias de veículos. A oferta, o valor de crédito e os critérios para usar a carta variam conforme a administradora e o contrato.',
      },
      {
        question: 'A parcela do consórcio de veículos fica igual até o fim?',
        answer:
          'Não necessariamente. O crédito e as parcelas podem ser reajustados conforme o índice e as regras definidos no contrato. Considere esses reajustes ao avaliar seu orçamento.',
      },
      {
        question: 'Quando posso retirar o veículo?',
        answer:
          'Após a contemplação e a aprovação da documentação e das garantias pela administradora. Sorteio ou oferta de lance não asseguram contemplação imediata.',
      },
    ],
    whatsappText:
      'Olá! Quero conversar sobre consórcio de veículos. Estou planejando comprar ou trocar um veículo e gostaria de entender carta de crédito, prazo, custos e regras do grupo.',
  },
} satisfies Record<Segment, {
  label: string
  breadcrumb: string
  title: string
  intro: string
  question: string
  uses: { title: string; description: string }[]
  compareTitle: string
  compareText: string
  faqs: { question: string; answer: string; sourceHref?: string; sourceLabel?: string }[]
  whatsappText: string
}>

export default function ConsorcioSegmentLanding({ segment }: { segment: Segment }) {
  const content = SEGMENT_CONTENT[segment]
  const pagePath = segment === 'imobiliario' ? '/consorcio-imobiliario' : '/consorcio-veiculos'
  const breadcrumbJsonLd = buildBreadcrumb([
    { name: 'Início', path: '/' },
    { name: 'Consórcio', path: '/consorcio' },
    { name: content.breadcrumb, path: pagePath },
  ])
  const faqJsonLd = buildFaqPageSchema(content.faqs)
  const whatsappHref = `${PHONE_WA_BASE}?text=${encodeURIComponent(content.whatsappText)}`

  return (
    <main className="min-h-screen bg-white pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-white">
        <div className="container mx-auto max-w-5xl px-6 pb-14 pt-8 md:pb-20">
          <nav className="mb-10 flex items-center gap-2 text-xs text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-dark">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/consorcio" className="hover:text-dark">Consórcio</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-dark" aria-current="page">{content.breadcrumb}</span>
          </nav>
          <span className="section-label">{content.label}</span>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-dark md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-gray-600 md:text-lg md:leading-8">
            {content.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#estimativa"
              className="inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-primary/90"
            >
              Simular parcela <FiArrowRight aria-hidden="true" />
            </a>
            <WhatsAppLink
              href={whatsappHref}
              source={`consorcio-${segment}-hero`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-gray-300 px-6 py-4 text-sm font-bold text-dark transition hover:border-dark"
            >
              <FaWhatsapp size={18} aria-hidden="true" /> Falar com Yuri
            </WhatsAppLink>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            A contemplação não tem data garantida. Confira custos e regras na proposta e no contrato.
          </p>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-[#f8f8f7] py-14 md:py-20">
        <div className="container mx-auto max-w-5xl px-6">
          <span className="section-label">Possibilidades</span>
          <h2 className="section-title mt-3">{content.question}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {content.uses.map((use) => (
              <article key={use.title} className="border border-gray-200 bg-white p-6">
                <FiCheckCircle size={22} className="text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold text-dark">{use.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{use.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="estimativa" className="scroll-mt-24 bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-5xl px-6">
          <span className="section-label">Estimativa inicial</span>
          <h2 className="section-title mt-3">Veja uma parcela-base para começar a conversa</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">
            Ajuste o valor da carta e o prazo. A estimativa usa uma referência média e não substitui a proposta da administradora.
          </p>
          <div className="mt-8">
          <ConsorcioPlanner
            initialSegment={segment === 'imobiliario' ? 'imobiliario' : 'automovel'}
            lockSegment
          />
          </div>
        </div>
      </section>

      <section className="bg-[#f8f8f7] py-14 md:py-20">
        <div className="container mx-auto max-w-5xl px-6">
          <span className="section-label">Entenda antes de contratar</span>
          <h2 className="section-title mt-3">{content.compareTitle}</h2>
          <p className="mt-5 max-w-3xl leading-7 text-gray-600">{content.compareText}</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ['1', 'Defina o objetivo e o valor de crédito.'],
              ['2', 'Compare prazo, parcela e custos previstos.'],
              ['3', 'Leia as regras de contemplação e uso da carta.'],
            ].map(([number, text]) => (
              <li key={number} className="flex gap-4 border border-gray-200 bg-white p-5">
                <span className="font-black text-primary">{number.padStart(2, '0')}</span>
                <span className="text-sm leading-6 text-gray-700">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <span className="section-label">Perguntas frequentes</span>
          <h2 className="section-title mt-3">Dúvidas sobre {content.label.toLowerCase()}</h2>
          <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-dark [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gray-300 text-primary transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pt-4 text-sm leading-7 text-gray-600">{faq.answer}</p>
                {faq.sourceHref && faq.sourceLabel && (
                  <a
                    href={faq.sourceHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-primary underline"
                  >
                    {faq.sourceLabel}
                  </a>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-white md:py-16">
        <div className="container mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <span className="text-xs font-black uppercase tracking-[.2em] text-white/75">Próximo passo</span>
            <h2 className="mt-3 text-3xl font-black">Converse sobre seu plano</h2>
            <p className="mt-3 max-w-2xl leading-7 text-white/85">
              Tire dúvidas sobre valores, prazo e condições do grupo antes de avaliar uma proposta.
            </p>
          </div>
          <WhatsAppLink
            href={whatsappHref}
            source={`consorcio-${segment}-cta`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-white px-6 py-4 text-sm font-bold text-primary transition hover:bg-gray-100"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> {PHONE_DISPLAY}
          </WhatsAppLink>
        </div>
      </section>

      <nav aria-label="Outras opções de consórcio" className="container mx-auto max-w-5xl px-6 py-8">
        <Link href="/consorcio" className="text-sm font-bold text-primary hover:underline">
          Ver todos os consórcios <FiArrowRight className="inline" aria-hidden="true" />
        </Link>
        <span className="px-3 text-gray-400" aria-hidden="true">·</span>
        <Link
          href={segment === 'imobiliario' ? '/consorcio-veiculos' : '/consorcio-imobiliario'}
          className="text-sm font-bold text-primary hover:underline"
        >
          {segment === 'imobiliario' ? 'Consórcio de veículos' : 'Consórcio imobiliário'}
        </Link>
      </nav>
    </main>
  )
}
