# CONTEXTO-CONSORCIOS.md

> Handoff técnico para continuar a implementação de consórcios no site Corretor Yuri.
> Atualizado em 2026-12-19.

## Objetivo

Adicionar ao site uma seção de consórcios imobiliários e de veículos, com arquitetura consistente com o projeto, Clean Code, TypeScript rigoroso e SEO técnico de alta qualidade. Preservar padrões de metadata, indexação, sitemap, tracking e componentes já existentes.

## Repositório e branch

- Repositório: https://github.com/valterduarte/yuriimoveis
- Branch de trabalho: `feature/consorcios-banner`
- Este documento foi adicionado como documentação de contexto; a landing page e o banner ainda precisam ser implementados e validados.

## Decisões

- Landing page planejada: `/consorcio`, hub para consórcio imobiliário e de veículos.
- Banner da Home deve apontar para `/consorcio`.
- Posição planejada do banner: depois de `FeaturedProperties` e antes de `FAQSection`.
- A administradora/parceira foi mencionada como “ADMICON”, possivelmente Ademicon, mas não confirmada. Manter marca e conteúdo neutros até confirmação.
- Não inventar taxas, prazos, condições de parceiros, contemplação garantida ou promessa de crédito imediato.
- Explicar com precisão que contemplação segue regras do grupo/contrato, por sorteio ou lance, e não tem data garantida.
- Não alterar schema global `WebSite`/`RealEstateAgent` para declarar o site como administradora ou parceiro sem comprovação.

## Padrões e arquivos existentes analisados

### `app/page.tsx`
Home atual importa/renderiza `HeroSection`, `FeaturedProperties`, `FAQSection` e `CTASection`. Adicionar `ConsorcioBanner` entre FeaturedProperties e FAQSection, preservando fluxo de dados e cache. Home consulta dados em paralelo, usa `revalidate = 300` e possui JSON-LD de FAQ.

### `lib/seo.ts`
Exporta `buildPageMetadata(input)`, responsável por metadata, Open Graph, canonical, robots e Twitter. Usar para metadata da landing page.

### `lib/config.ts`
Contém `SITE_URL`, `PHONE_WA_BASE`, `PHONE_DISPLAY`. Reutilizar constantes, sem hardcode de domínio ou telefone.

### `components/WhatsAppLink.tsx`
Componente client com props como `href`, `source`, `className` e children. Faz tracking de clique via `/api/track-click` e Google Analytics. CTAs da página devem usá-lo e ter source específico.

### `lib/jsonLd/index.ts`
Exporta builders como `buildArticleSchema`, `buildBreadcrumb`, `buildFaqPageSchema` e `buildHomepageJsonLd`. Reutilizar builders locais quando aplicáveis.

### `lib/jsonLd/global.ts`
Schema global existente representa `WebSite` e `RealEstateAgent`. Não modificar para declarar parceria/administradora de consórcio sem evidência.

### `app/mcmv-osasco/page.tsx`
Referência de landing page: metadata com builder, Article, Breadcrumb, FAQPage schema, FAQ visível, CTAs via WhatsAppLink e seções com links internos. Usar como padrão estrutural, sem copiar conteúdo específico do MCMV.

### `components/home/FeaturedProperties.tsx`
Referência visual: `py-20`, `container mx-auto px-6`, `section-label`, `section-title`, classes `reveal`, Tailwind e botões já usados.

### `app/sitemap.ts`
Sitemap dinâmico de imóveis/localidades/filtros com regras próprias. Adicionar `/consorcio` somente à lista curada de páginas estáticas; não modificar regras de indexação dinâmica. Valores sugeridos: changeFrequency monthly, priority 0.8, ajustando ao formato local.

## Implementação planejada

### 1. `app/consorcio/page.tsx`

- Metadata via `buildPageMetadata`, URL/canonical `${SITE_URL}/consorcio`.
- Breadcrumb Início → Consórcio.
- Article schema e FAQPage schema alinhados ao conteúdo visível.
- Hero com CTA WhatsApp e âncora para conteúdo.
- Cards: consórcio imobiliário e consórcio de veículos.
- Seção “como funciona” em etapas.
- Comparação informativa consórcio x financiamento, sem afirmar que um é sempre melhor.
- FAQ visível: o que é; diferença de financiamento; uso da carta após contemplação; sorteio/lance; ausência de garantia de contemplação imediata; modalidades; orçamento.
- CTA final e links internos para `/simulador` e `/imoveis`, após confirmar que as rotas existem.

Conteúdo geral: consórcio é autofinanciamento em grupo; o crédito é utilizado após contemplação e cumprimento de requisitos contratuais/administrativos; contemplação por sorteio ou lance segundo contrato; taxas e condições variam por administradora/plano.

### 2. `components/home/ConsorcioBanner.tsx`

Banner alinhado ao visual atual. Texto sugerido:
- Eyebrow: Consórcio
- Headline: “Seu próximo imóvel ou veículo começa com planejamento”
- Explicação curta e neutra.
- Link para `/consorcio`.
- Cards/atalhos para imobiliário e veículos.
- Evitar dependências extras desnecessárias.

### 3. Home

Importar e renderizar `<ConsorcioBanner />` após `<FeaturedProperties />` e antes de `<FAQSection />`. Preservar os outros componentes e a lógica de carregamento.

### 4. Sitemap

Adicionar `/consorcio` à lista estática/curada. Evitar URL duplicada e não mexer na lógica dinâmica.

## Validação

Executar scripts existentes no package.json, previstos:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Revisar:
- metadata, canonical e indexabilidade da rota;
- posição do banner e responsividade;
- links internos e CTA WhatsApp;
- tracking pelo WhatsAppLink;
- sitemap sem duplicatas;
- JSON-LD válido e fiel ao conteúdo visível;
- acessibilidade básica (headings, links claros, foco e contraste);
- ausência de afirmações comerciais não verificadas.

FAQPage schema não garante rich results; resultados enriquecidos dependem dos critérios atuais dos buscadores.

## Próximos passos

1. Conferir estado atual do branch e working tree antes de editar código.
2. Criar `app/consorcio/page.tsx` e `components/home/ConsorcioBanner.tsx`, se ainda não existirem.
3. Integrar o banner em `app/page.tsx`.
4. Incluir `/consorcio` no sitemap estático.
5. Rodar typecheck, lint, testes e build; corrigir erros usando os logs reais.
6. Revisar página e então considerar commit/push.

## Retomar em outra conversa

Anexar este arquivo e pedir:

> Continue a implementação de consórcios no Corretor Yuri a partir do CONTEXTO-CONSORCIOS.md. Confira primeiro o estado real do repositório/branch, siga as decisões documentadas e não presuma que a landing page ou o banner já foram implementados.
