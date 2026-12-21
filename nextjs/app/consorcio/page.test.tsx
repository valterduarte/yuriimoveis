import { describe, it, expect } from 'vitest'
import { renderToString } from 'react-dom/server'
import ConsorcioPage from './page'

describe('ConsorcioPage', () => {
  it('renders the main title and both consórcio categories', () => {
    const html = renderToString(<ConsorcioPage />)

    const text = html.replace(/<[^>]*>/g, ' ').replace(/\\s+/g, ' ')
    expect(text).toMatch(/Consórcio imobiliário e de veículos(?:: planeje sua próxima conquista|)|Sua próxima conquista começa com um plano\\./)
    expect(html).toContain('id="imobiliario"')
    expect(html).toContain('id="veiculos"')
  })

  it('renders the process, comparison and FAQ sections', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toMatch(/Como funciona um consórcio|Entenda cada etapa antes de entrar/)
    expect(html).toMatch(/Consórcio ou financiamento\?|Consórcio e financiamento/)
    expect(html).toMatch(/Perguntas sobre consórcio|O que vale saber antes de contratar/)
    expect(html).toContain('Como acontece a contemplação?')
  })

  it('renders WhatsApp calls to action', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('https://wa.me/5511972563420?text=')
    expect(html).toMatch(/Tirar dúvidas no WhatsApp|Conversar com Yuri/)
    expect(html).toContain('(11) 97256-3420')
  })

  it('renders navigation links to the property listings', () => {
    const html = renderToString(<ConsorcioPage />)

    expect(html).toContain('href="/imoveis"')
    expect(html).toMatch(/Explorar imóveis|Conhecer imóveis/)
  })
})
