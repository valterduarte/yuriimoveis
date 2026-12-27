import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowRight, FiCheckCircle, FiHome, FiShield, FiTruck, FiUsers } from 'react-icons/fi'
import { SITE_URL, PHONE_WA_BASE, PHONE_DISPLAY } from '../../lib/config'
import { buildArticleSchema, buildBreadcrumb, buildFaqPageSchema } from '../../lib/jsonLd'
import { buildPageMetadata } from '../../lib/seo'
import WhatsAppLink from '../../components/WhatsAppLink'

const PAGE_URL = `${SITE_URL}/consorcio`
const TITLE = 'Consórcio imobiliário e de veículos | Corretor Yuri'
const DESCRIPTION =
  'Planeje a compra do seu imóvel ou veículo sem juros bancários e sem entrada. Entenda como funciona o consórcio, estratégias de lance, vantagens e diferenças para o financiamento.'

const WA_TEXT = encodeURIComponent(
  'Olá! Quero entender melhor como funciona o consórcio imobiliário ou de veículos.'
)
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
    answer:
      'O consórcio é uma modalidade de compra planejada em grupo, regulamentada pelo Banco Central do Brasil (Lei 11.795/2008). Os participantes contribuem mensalmente para formar um fundo comum, e o uso da carta de crédito acontece após a contemplação, seguindo as regras do contrato.',
  },
  {
    question: 'Consórcio é igual a financiamento?',
    answer:
      'Não. No financiamento, o banco libera o crédito após aprovação e cobra juros sobre o saldo devedor. No consórcio, não há juros bancários nem entrada obrigatória — há taxa de administração diluída nas parcelas, e o crédito é disponibilizado após contemplação por sorteio ou lance.',
  },
  {
    question: 'Como acontece a contemplação?',
    answer:
      'A contemplação pode ocorrer mensalmente nas assembleias por meio de sorteio ou lance, conforme as regras do grupo e do contrato. A oferta de lance aumenta as chances, mas não garante contemplação, e o sorteio não permite prever uma data exata.',
  },
  {
    question: 'O que é lance?',
    answer:
      'O lance é uma antecipação opcional de parcelas oferecida nas assembleias para tentar antecipar a contemplação. Existem modalidades diferentes (como lance livre, fixo ou embutido), que variam de acordo com o regulamento do grupo.',
  },
  {
    question: 'É possível ser contemplado logo no início?',
    answer:
      'Pode acontecer, mas não há garantia de contemplação em uma data específica. Antes de contratar, considere que você pode precisar esperar e mantenha o planejamento financeiro compatível com essa possibilidade.',
  },
  {
    question: 'Quando posso usar a carta de crédito?',
    answer:
      'Após a contemplação, a administradora faz a análise de documentação, garantias e demais condições contratuais. Com tudo aprovado, a carta de crédito é liberada para a aquisição do bem ou serviço permitido no contrato.',
  },
  {
    question: 'O consórcio tem juros ou outras cobranças?',
    answer:
      'Não há cobrança de juros de financiamento, mas o consórcio inclui taxa de administração e pode prever fundo de reserva, seguro prestamista e reajustes anuais conforme o índice do contrato. Avalie sempre o custo total antes de fechar.',
  },
  {
    question: 'O que acontece se eu precisar cancelar o consórcio?',
    answer:
      'Em caso de cancelamento ou desistência, a cota deixa de participar normalmente das assembleias de contemplação e a devolução dos valores pagos ocorre conforme previsto na Lei 11.795/2008 e no regulamento do grupo, sujeita às deduções contratuais.',
  },
  {
    question: 'Como saber se cabe no meu orçamento?',
    answer:
      'Avalie o valor da parcela atual, possíveis reajustes anuais, duração do grupo, taxas, reserva financeira e a possibilidade de aguardar a contemplação. Não comprometa recursos essenciais nem contrate com base em promessa de contemplação garantida.',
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
    <main className="min-h-screen bg-white pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-white">
        <div className="container mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-24">
          <nav className="mb-12 flex items-center gap-2 text-xs text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-dark">
              Início
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-dark" aria-current="page">
              Consórcio
            </span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <span className="mb-5 inline-flex items-center gap-3 text-xs font-black uppercase tracking-[.2em] text-primary">
                <span className="h-[2px] w-8 bg-primary" /> Planejamento que abre caminhos
              </span>
              <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-dark md:text-6xl">
                Sua próxima conquista começa com <span className="text-primary">um plano.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 md:text-lg md:leading-8">
                Uma alternativa planejada para conquistar seu imóvel ou veículo{' '}
                <strong className="font-semibold text-dark">sem juros bancários e sem entrada</strong>
                , com parcelas que cabem no seu orçamento e acompanhamento consultivo do início à
                contemplação.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppLink
                  href={WA_HREF}
                  source="consorcio-hero"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-primary/90"
                >
                  <FaWhatsapp size={18} aria-hidden="true" /> Conversar com Yuri
                </WhatsAppLink>
                <a
                  href="#opcoes"
                  className="inline-flex items-center gap-3 border border-gray-300 px-6 py-4 text-sm font-bold text-dark transition hover:border-dark"
                >
                  Ver opções <FiArrowRight aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Atendimento consultivo em Osasco e região · Imóveis e veículos · Sem juros bancários
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -right-4 -top-4 h-24 w-24 border-2 border-primary md:-right-6 md:-top-6 md:h-32 md:w-32" />
              <div className="relative bg-[#f4f1ef] p-7 md:p-10">
                <div className="flex items-center justify-between border-b border-gray-300 pb-5">
                  <span className="text-xs font-black uppercase tracking-[.16em] text-primary">
                    O caminho da conquista
                  </span>
                  <span className="text-xs font-bold text-gray-500">01 / 04</span>
                </div>
                <p className="mt-8 text-3xl font-black leading-tight text-dark md:text-4xl">
                  Objetivo claro.
                  <br />
                  Escolha consciente.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    ['01', 'Defina o segmento e o crédito ideal'],
                    ['02', 'Contribua com parcelas planejadas'],
                    ['03', 'Participe de sorteios e estratégias de lance'],
                    ['04', 'Use a carta com apoio na documentação'],
                  ].map(([n, label]) => (
                    <div key={n} className="flex items-center gap-4 border-b border-gray-300 pb-4">
                      <span className="text-sm font-black text-primary">{n}</span>
                      <span className="text-sm font-semibold text-gray-700">{label}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs leading-5 text-gray-500">
                  A contemplação depende de sorteio ou lance e das regras do grupo. Não há data
                  garantida.
                </p>
              </div>
              <div className="absolute -bottom-3 -left-3 h-10 w-10 bg-primary md:-bottom-4 md:-left-4 md:h-14 md:w-14" />
            </div>
          </div>
        </div>
      </section>

      {/* Opções / Segmentos */}
      <section id="opcoes" className="scroll-mt-20 border-y border-gray-200 bg-[#f8f8f7] py-16 md:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-3xl">
            <span className="section-label">O que é possível conquistar</span>
            <h2 className="section-title mt-3">Qual conquista está nos seus planos?</h2>
            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Com a carta de crédito contemplada, você escolhe o bem ou projeto que faz sentido para
              o seu momento de vida — com parcelas personalizadas e planejamento.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article
              id="imobiliario"
              className="scroll-mt-24 flex flex-col border border-gray-200 bg-white p-7 md:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center bg-[#f8e9e9] text-primary">
                  <FiHome size={28} aria-hidden="true" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                  01 / Patrimônio
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-black text-dark md:text-3xl">
                Consórcio imobiliário
              </h3>
              <p className="mt-4 leading-7 text-gray-600">
                Para realizar projetos imobiliários de forma programada: comprar casa, apartamento
                ou terreno, construir, reformar ou até quitar saldo devedor e financiamento
                imobiliário.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700">
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Compra de imóvel residencial, comercial ou terreno.
                </li>
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Construção, reforma ou quitação de financiamento existente.
                </li>
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Planejamento de longo prazo sem juros bancários.
                </li>
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/imoveis"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                >
                  Conhecer imóveis <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article
              id="veiculos"
              className="scroll-mt-24 flex flex-col border border-gray-200 bg-white p-7 md:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center bg-[#f8e9e9] text-primary">
                  <FiTruck size={28} aria-hidden="true" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                  02 / Mobilidade
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-black text-dark md:text-3xl">
                Consórcio de veículos
              </h3>
              <p className="mt-4 leading-7 text-gray-600">
                Uma alternativa inteligente para trocar ou comprar seu carro, moto, utilitário ou
                caminhão sem comprometer sua reserva com juros altos de financiamento.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700">
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Carros novos ou seminovos, motos, utilitários e pesados.
                </li>
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Parcelas mensais acessíveis e comparáveis no custo total.
                </li>
                <li className="flex gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  Estratégia alinhada ao seu orçamento e às regras do grupo.
                </li>
              </ul>
              <div className="mt-auto pt-8">
                <a
                  href={WA_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                >
                  Tirar dúvidas sobre veículos <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Vantagens e Segurança */}
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-3xl">
            <span className="section-label">Segurança e transparência</span>
            <h2 className="section-title mt-3">Por que planejar com consórcio?</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FiShield,
                title: 'Regulamentado pelo BC',
                desc: 'Todo o sistema de consórcios é normatizado e fiscalizado pelo Banco Central do Brasil (Lei 11.795/2008).',
              },
              {
                icon: FiCheckCircle,
                title: 'Sem intermediários',
                desc: 'Os pagamentos são feitos diretamente à administradora autorizada, nunca para contas de terceiros.',
              },
              {
                icon: FiUsers,
                title: 'Apoio de ponta a ponta',
                desc: 'Orientação consultiva do primeiro cálculo até a análise documental e liberação da carta de crédito.',
              },
              {
                icon: FiHome,
                title: 'Estratégia sob medida',
                desc: 'Escolha de prazos, parcelas e modalidades de lance compatíveis com o seu momento financeiro.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="border border-gray-200 bg-[#f8f8f7] p-6">
                <div className="flex h-11 w-11 items-center justify-center bg-[#f8e9e9] text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-bold text-dark">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="scroll-mt-24 bg-dark py-16 text-white md:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <span className="text-xs font-black uppercase tracking-[.2em] text-primary">
                Do plano à contemplação
              </span>
              <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                Entenda cada etapa antes de entrar.
              </h2>
              <p className="mt-5 leading-7 text-white/65">
                O consórcio é uma compra planejada em grupo. A carta de crédito fica disponível após
                a contemplação e o cumprimento das exigências contratuais.
              </p>
            </div>
            <ol className="divide-y divide-white/15">
              {[
                [
                  'Defina seu objetivo',
                  'Compare valor de crédito, prazo, parcela, reajustes e taxas para selecionar o grupo ideal.',
                ],
                [
                  'Contribua mensalmente',
                  'As parcelas formam o fundo comum do grupo e mantêm sua cota ativa para as assembleias.',
                ],
                [
                  'Participe das assembleias',
                  'A contemplação ocorre por sorteio ou oferta de lances estratégicos, conforme o regulamento.',
                ],
                [
                  'Passe pela análise',
                  'Após ser contemplado, a administradora verifica documentação, garantias e capacidade de pagamento.',
                ],
                [
                  'Use a carta de crédito',
                  'Com o crédito liberado, você escolhe o bem permitido no contrato com apoio nos procedimentos.',
                ],
              ].map(([title, description], index) => (
                <li key={title} className="flex gap-5 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-primary text-sm font-black text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/65">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10 border-l-2 border-primary bg-white/5 px-5 py-4 text-sm leading-6 text-white/70">
            <strong className="text-white">Importante:</strong> não existe garantia de contemplação
            imediata nem de data específica. A oferta de lance também não assegura contemplação.
          </div>
        </div>
      </section>

      {/* Comparativo */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <span className="section-label">Decisão informada</span>
            <h2 className="section-title mt-3">Consórcio ou financiamento?</h2>
            <p className="mt-5 leading-7 text-gray-600">
              Não existe uma resposta única. A diferença principal é quando você precisa do bem e
              quanto pretende pagar no custo total. Compare as condições reais antes de contratar.
            </p>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparação geral entre consórcio e financiamento; condições variam conforme contrato
                e instituição.
              </caption>
              <thead>
                <tr className="bg-dark text-white">
                  <th scope="col" className="p-5">
                    Ponto de comparação
                  </th>
                  <th scope="col" className="p-5">
                    Consórcio
                  </th>
                  <th scope="col" className="p-5">
                    Financiamento
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-200">
                  <th scope="row" className="p-5 font-bold">
                    Quando acessa o bem
                  </th>
                  <td className="p-5">Após contemplação e análise</td>
                  <td className="p-5">Após aprovação e contratação</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th scope="row" className="p-5 font-bold">
                    Prazo de aquisição
                  </th>
                  <td className="p-5">Não há data garantida</td>
                  <td className="p-5">Pode ocorrer no início do contrato</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th scope="row" className="p-5 font-bold">
                    Custos
                  </th>
                  <td className="p-5">Taxa de administração e encargos contratuais (sem juros)</td>
                  <td className="p-5">Juros e demais custos do crédito</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th scope="row" className="p-5 font-bold">
                    Entrada
                  </th>
                  <td className="p-5">Não obrigatória</td>
                  <td className="p-5">Geralmente exigida</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th scope="row" className="p-5 font-bold">
                    Perfil de planejamento
                  </th>
                  <td className="p-5">Flexibilidade para esperar a contemplação</td>
                  <td className="p-5">Necessidade imediata e aprovação de crédito</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-5 text-gray-500">
            Comparação ilustrativa, não constitui oferta financeira. Taxas, critérios, reajustes e
            condições dependem da administradora ou instituição e do contrato vigente.
          </p>
        </div>
      </section>

      {/* Prova social local adaptada */}
      <section className="border-t border-gray-200 bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-3xl">
            <span className="section-label">Atendimento próximo e consultivo</span>
            <h2 className="section-title mt-3">Como ajudamos clientes em Osasco e região</h2>
            <p className="mt-4 leading-7 text-gray-600">
              Cada plano é analisado caso a caso, sem fórmulas prontas e com explicação direta de
              cada regra antes da assinatura.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                tag: 'Primeiro imóvel',
                text: 'Planejamento de carta de crédito para quem quer sair do aluguel sem comprometer a renda com juros altos de financiamento.',
              },
              {
                tag: 'Troca de veículo',
                text: 'Análise de parcela, prazo e estratégia de lance para organizar a compra ou troca do carro sem apertar o orçamento mensal.',
              },
              {
                tag: 'Construção ou reforma',
                text: 'Orientação sobre uso do crédito imobiliário para construir, reformar ou quitar saldo devedor com documentação em dia.',
              },
            ].map((item) => (
              <div key={item.tag} className="border border-gray-200 bg-[#f8f8f7] p-7">
                <span className="text-xs font-black uppercase tracking-[.16em] text-primary">
                  {item.tag}
                </span>
                <p className="mt-4 text-sm leading-7 text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-gray-200 bg-[#f8f8f7] py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-6">
          <span className="section-label">Perguntas frequentes</span>
          <h2 className="section-title mt-3">O que vale saber antes de contratar</h2>
          <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group bg-transparent py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-dark [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gray-300 text-primary transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pt-4 text-sm leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="container mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[.2em] text-white/75">
              Vamos conversar
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              Seu objetivo merece um plano bem pensado.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/85">
              Tire suas dúvidas e avalie os próximos passos com orientação. Não comercializamos cotas
              com data certa de contemplação — confira taxas, regras e condições diretamente na
              proposta e no contrato.
            </p>
          </div>
          <WhatsAppLink
            href={WA_HREF}
            source="consorcio-cta"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-white px-7 py-4 text-sm font-bold text-primary transition hover:bg-gray-100"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> {PHONE_DISPLAY}
          </WhatsAppLink>
        </div>
      </section>
    </main>
  )
}
