import ConsorcioSegmentLanding from '../../components/consorcio/ConsorcioSegmentLanding'
import { SITE_URL } from '../../lib/config'
import { buildPageMetadata } from '../../lib/seo'

const TITLE = 'Consórcio de veículos: carro, moto e caminhão | Corretor Yuri'
const DESCRIPTION =
  'Simule uma parcela-base de consórcio de veículos e compare carta de crédito, prazo, taxa de administração e regras para comprar carro, moto ou caminhão.'

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/consorcio-veiculos`,
  type: 'website',
  ogImageAlt: 'Consórcio de veículos para planejar a compra de carro, moto ou caminhão',
})

export default function ConsorcioVeiculosPage() {
  return <ConsorcioSegmentLanding segment="veiculos" />
}
