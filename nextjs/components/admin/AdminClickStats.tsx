'use client'

import { useCallback, useState } from 'react'
import { apiClient } from '../../lib/apiClient'
import { API_URL } from '../../lib/config'
import { useApiResource } from '../../hooks/useApiResource'

interface ClickStats {
  days: number
  total: number
  bySource: { source: string; clicks: string }[]
  byDevice: { device: string; clicks: string }[]
  byPage: { page: string; clicks: string }[]
  byDay: { date: string; clicks: string }[]
  recent: { id: number; source: string; page: string; device: string; created_at: string }[]
}

const SOURCE_LABELS: Record<string, string> = {
  'header-icon': 'Header (ícone)',
  'header-cta': 'Header (Fale Conosco)',
  'header-mobile': 'Header (menu mobile)',
  'footer-social': 'Footer (ícone social)',
  'footer-contato': 'Footer (link contato)',
  'footer-cta': 'Footer (Encontre seu imóvel)',
  'home-cta': 'Home (CTA)',
  'floating-bar': 'Barra flutuante (mobile)',
  'contato-info': 'Contato (botão info)',
  'contato-cta': 'Contato (botão principal)',
  'imovel-contato': 'Imóvel (seção contato)',
  'imovel-simulacao': 'Imóvel (simulação)',
  'imovel-barra-mobile': 'Imóvel (barra mobile)',
  'lista-sem-resultado': 'Lista (sem resultados)',
  'bairro-sem-resultado': 'Bairro (sem imóveis)',
  'consorcio-cta': 'Consórcio (CTA final)',
  'consorcio-imobiliario': 'Consórcio (CTA imobiliário)',
  'consorcio-veiculos': 'Consórcio (CTA veículos)',
  'consorcio-simulador': 'Consórcio (simulador)',
  'consorcio-imobiliario-hero': 'Consórcio imobiliário (CTA do topo)',
  'consorcio-imobiliario-cta': 'Consórcio imobiliário (CTA final)',
  'consorcio-veiculos-hero': 'Consórcio de veículos (CTA do topo)',
  'consorcio-veiculos-cta': 'Consórcio de veículos (CTA final)',
}

interface AdminClickStatsProps {
  authHeader: () => { Authorization: string }
  onAuthError: () => void
}

export default function AdminClickStats({ authHeader, onAuthError }: AdminClickStatsProps) {
  const [days, setDays] = useState(30)
  const fetchStats = useCallback(
    () => apiClient.get<ClickStats>(`${API_URL}/api/track-click?days=${days}`, { headers: authHeader() }),
    [days, authHeader],
  )
  const { data: stats, loading } = useApiResource(fetchStats, { onAuthError })

  if (loading) {
    return <p className="text-sm text-gray-500 py-10 text-center">Carregando estatísticas...</p>
  }

  if (!stats || stats.total === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-md border border-gray-300">
        <p className="text-4xl mb-3" aria-hidden="true">📊</p>
        <p className="text-sm text-gray-500">Nenhum click registrado nos últimos {days} dias.</p>
      </div>
    )
  }

  const maxBySource = Math.max(...stats.bySource.map(s => Number(s.clicks)))
  const maxByDay = Math.max(...stats.byDay.map(d => Number(d.clicks)))

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="text-2xl font-black text-dark">{stats.total}</span> clicks nos últimos
        </p>
        <select
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="rounded-md border border-gray-300 text-xs px-3 py-2 bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/40"
        >
          <option value={7}>7 dias</option>
          <option value={14}>14 dias</option>
          <option value={30}>30 dias</option>
          <option value={60}>60 dias</option>
          <option value={90}>90 dias</option>
        </select>
      </div>

      {/* Recent clicks feed — trace an individual lead back to its button + property */}
      {stats.recent?.length > 0 && (
        <div className="bg-white rounded-md border border-gray-300 p-6">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Cliques recentes</h3>
          <div className="divide-y divide-gray-50">
            {stats.recent.map(c => (
              <div key={c.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                <div className="min-w-0">
                  <p className="font-medium text-dark">
                    {SOURCE_LABELS[c.source] || c.source}
                    <span className="ml-2 text-xs uppercase tracking-wide text-gray-500">
                      {c.device === 'mobile' ? 'Mobile' : 'Desktop'}
                    </span>
                  </p>
                  <a
                    href={c.page}
                    target="_blank"
                    rel="noreferrer"
                    title={c.page}
                    className="block text-gray-500 truncate hover:text-primary hover:underline"
                  >
                    {c.page}
                  </a>
                </div>
                <span className="shrink-0 text-gray-500 whitespace-nowrap">
                  {new Date(c.created_at).toLocaleString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Device split */}
      <div className="bg-white rounded-md border border-gray-300 p-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Dispositivo</h3>
        <div className="flex gap-4">
          {stats.byDevice.map(d => {
            const pct = Math.round((Number(d.clicks) / stats.total) * 100)
            return (
              <div key={d.device} className="flex-1 text-center p-4 bg-gray-50 border border-gray-100">
                <p className="text-2xl font-black text-dark">{pct}%</p>
                <p className="text-xs uppercase tracking-wide text-gray-500 mt-1">
                  {d.device === 'mobile' ? 'Mobile' : 'Desktop'}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{d.clicks} clicks</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* By source */}
      <div className="bg-white rounded-md border border-gray-300 p-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Por origem</h3>
        <div className="space-y-3">
          {stats.bySource.map(s => {
            const pct = (Number(s.clicks) / maxBySource) * 100
            return (
              <div key={s.source}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-700">{SOURCE_LABELS[s.source] || s.source}</span>
                  <span className="font-bold text-dark">{s.clicks}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* By page */}
      <div className="bg-white rounded-md border border-gray-300 p-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Por página</h3>
        <div className="space-y-2">
          {stats.byPage.map(p => (
            <div key={p.page} className="flex items-center justify-between text-xs py-2 border-b border-gray-50 last:border-0">
              <a
                href={p.page}
                target="_blank"
                rel="noreferrer"
                title={p.page}
                className="text-gray-600 truncate max-w-[70%] hover:text-primary hover:underline"
              >
                {p.page}
              </a>
              <span className="font-bold text-dark">{p.clicks}</span>
            </div>
          ))}
        </div>
      </div>

      {/* By day */}
      <div className="bg-white rounded-md border border-gray-300 p-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Por dia</h3>
        <div className="flex items-end gap-1 h-32">
          {stats.byDay.slice().reverse().map(d => {
            const pct = maxByDay > 0 ? (Number(d.clicks) / maxByDay) * 100 : 0
            const dateLabel = new Date(d.date + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
            return (
              <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                <div
                  className="w-full bg-primary/80 hover:bg-primary rounded-t transition-all min-h-[2px]"
                  style={{ height: `${Math.max(pct, 2)}%` }}
                />
                <span className="text-[10px] mt-1 hidden group-hover:block absolute -top-5 bg-dark text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                  {dateLabel}: {d.clicks}
                </span>
              </div>
            )
          })}
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 mt-1">
          <span>{stats.byDay.length > 0 && new Date(stats.byDay[stats.byDay.length - 1].date + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</span>
          <span>{stats.byDay.length > 0 && new Date(stats.byDay[0].date + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</span>
        </div>
      </div>
    </div>
  )
}
