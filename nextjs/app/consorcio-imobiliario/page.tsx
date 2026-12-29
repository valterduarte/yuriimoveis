import ConsorcioSegmentLanding from '../../components/consorcio/ConsorcioSegmentLanding'
import { SITE_URL } from '../../lib/config'
import { buildPageMetadata } from '../../lib/seo'

const TITLE = 'Consórcio imobiliário: simule sua parcela | Corretor Yuri'
const DESCRIPTION =
  'Simule uma parcela-base de consórcio imobiliário e compare carta de crédito, prazo, taxa de administração e regras para comprar, construir ou reformar.'

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/consorcio-imobiliario`,
  type: 'website',
  ogImageAlt: 'Consórcio imobiliário para planejar a compra de um imóvel',
})

export default function ConsorcioImobiliarioPage() {
  return <ConsorcioSegmentLanding segment="imobiliario" />
}
