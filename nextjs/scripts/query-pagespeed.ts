import { config } from 'dotenv'

config({ path: '.env.local' })

const API_URL = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed'
const DEFAULT_URL = 'https://corretoryuri.com.br/'

interface PsiMetric {
  category?: string
  percentile?: number
  distributions?: { min?: number; max?: number; proportion?: number }[]
}

interface PsiExperience {
  overall_category?: string
  metrics?: Record<string, PsiMetric>
}

interface PsiResponse {
  error?: { code?: number; message?: string; status?: string }
  loadingExperience?: PsiExperience
  originLoadingExperience?: PsiExperience
  lighthouseResult?: {
    finalUrl?: string
    categories?: { performance?: { score?: number } }
    audits?: Record<string, { title?: string; displayValue?: string; numericValue?: number }>
  }
}

function formatMetric(metric: PsiMetric): string {
  const value = metric.percentile
  if (value === undefined) return metric.category ?? 'sem valor'
  return `${value}${metric.category ? ` (${metric.category})` : ''}`
}

function printExperience(label: string, experience?: PsiExperience) {
  console.log(`\n${label}: ${experience?.overall_category ?? 'sem dados de campo'}`)
  const metrics = experience?.metrics
  if (!metrics) return

  for (const name of [
    'LARGEST_CONTENTFUL_PAINT_MS',
    'INTERACTION_TO_NEXT_PAINT',
    'CUMULATIVE_LAYOUT_SHIFT_SCORE',
    'FIRST_CONTENTFUL_PAINT_MS',
    'EXPERIMENTAL_TIME_TO_FIRST_BYTE',
  ]) {
    const metric = metrics[name]
    if (metric) console.log(`  ${name}: ${formatMetric(metric)}`)
  }
}

async function main() {
  const targetUrl = process.argv[2] ?? DEFAULT_URL
  let parsedUrl: URL
  try {
    parsedUrl = new URL(targetUrl)
  } catch {
    throw new Error(`URL inválida: ${targetUrl}`)
  }
  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    throw new Error('A URL precisa começar com http:// ou https://')
  }

  const params = new URLSearchParams({
    url: parsedUrl.toString(),
    strategy: 'mobile',
    category: 'performance',
  })
  const apiKey = process.env.PAGESPEED_API_KEY?.trim()
  if (apiKey) params.set('key', apiKey)
  const response = await fetch(`${API_URL}?${params}`, {
    signal: AbortSignal.timeout(60_000),
  })
  const data = (await response.json()) as PsiResponse
  if (!response.ok) {
    throw new Error(`PageSpeed Insights retornou ${response.status}: ${data.error?.message ?? 'erro sem detalhes'}`)
  }

  console.log(`PageSpeed Insights — ${data.lighthouseResult?.finalUrl ?? parsedUrl.toString()} (mobile)`)
  printExperience('Dados de campo da URL', data.loadingExperience)
  printExperience('Dados de campo da origem', data.originLoadingExperience)

  const audits = data.lighthouseResult?.audits ?? {}
  const performance = data.lighthouseResult?.categories?.performance?.score
  console.log(`\nLighthouse: ${performance === undefined ? 'sem pontuação' : `${Math.round(performance * 100)}/100`}`)
  for (const id of ['largest-contentful-paint', 'interaction-to-next-paint', 'cumulative-layout-shift', 'first-contentful-paint', 'speed-index']) {
    const audit = audits[id]
    if (audit) console.log(`  ${audit.title ?? id}: ${audit.displayValue ?? 'sem valor'}`)
  }
}

main().catch(error => {
  console.error(`Falha na consulta PSI: ${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
})
