import { describe, it, expect } from 'vitest'
import { renderToString } from 'react-dom/server'
import ConsorcioPage from './page'

describe('ConsorcioPage', () => {
  it('renders the main title and both consórcio categories', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('Consórcio imobiliário e de veículos: planeje sua próxima conquista')
    expect(html).toContain('id="imobiliario"')
    expect(html).toContain('id="veiculos"')
  })

  it('renders the process, comparison and FAQ sections', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('Como funciona um consórcio')
    expect(html).toContain('Consórcio ou financiamento?')
    expect(html).toContain('Perguntas sobre consórcio')
    expect(html).toContain('Como acontece a contemplação?')
  })

  it('renders WhatsApp calls to action', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('https://wa.me/5511972563420?text=')
    expect(html).toContain('Tirar dúvidas no WhatsApp')
    expect(html).toContain('(11) 97256-3420')
  })

  it('renders navigation links to the property listings', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('href="/imoveis"')
    expect(html).toContain('Explorar imóveis')
  })
})
