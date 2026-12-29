import { describe, it, expect } from 'vitest'
import { renderToString } from 'react-dom/server'
import ConsorcioPage from './page'

describe('ConsorcioPage', () => {
  it('renders the main title and both consórcio categories', () => {
    const html = renderToString(<ConsorcioPage />)

    const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
    expect(text).toContain('Consórcio para imóvel ou veículo: planeje sua próxima conquista.')
    expect(html).toContain('id="imobiliario"')
    expect(html).toContain('id="veiculos"')
  })

  it('renders the process, comparison and FAQ sections', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('Saiba o que acontece em cada etapa.')
    expect(html).toContain('Consórcio ou financiamento: o que combina com seu prazo?')
    expect(html).toContain('Tire as dúvidas antes de contratar')
    expect(html).toContain('Como acontece a contemplação?')
  })

  it('renders WhatsApp calls to action', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('https://wa.me/5511972563420?text=')
    expect(html).toContain('Tirar dúvidas sobre veículos')
    expect(html).toContain('(11) 97256-3420')
  })

  it('renders navigation links to the property listings', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('href="/imoveis"')
    expect(html).toMatch(/Explorar imóveis|Conhecer imóveis/)
  })
})
