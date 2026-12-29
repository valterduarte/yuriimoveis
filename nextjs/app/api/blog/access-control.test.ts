import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'

const mocks = vi.hoisted(() => ({
  query: vi.fn(),
  requireAuth: vi.fn(),
}))

vi.mock('../../../lib/db', () => ({
  getDb: () => ({ query: mocks.query }),
}))

vi.mock('../../../lib/requireAuth', () => ({
  requireAuth: mocks.requireAuth,
}))

import { GET as getBlogList } from './route'
import { GET as getBlogPost } from './[id]/route'

function request(url: string): NextRequest {
  return new NextRequest(`http://localhost${url}`)
}

describe('blog API access control', () => {
  beforeEach(() => {
    mocks.query.mockReset()
    mocks.requireAuth.mockReset().mockReturnValue(null)
  })

  it('rejects a public request for all posts without querying the database', async () => {
    const response = await getBlogList(request('/api/blog?todos=true'))

    expect(response.status).toBe(401)
    expect(mocks.query).not.toHaveBeenCalled()
  })

  it('returns published posts publicly with public cache headers', async () => {
    mocks.query.mockResolvedValue({ rows: [{ id: 1, total: '1', tags: '[]' }] })

    const response = await getBlogList(request('/api/blog'))

    expect(response.status).toBe(200)
    expect(mocks.query.mock.calls[0][0]).toContain('WHERE publicado = true')
    expect(response.headers.get('cache-control')).toBe('public, max-age=60')
  })

  it('returns unpublished posts only to admins and disables caching', async () => {
    mocks.requireAuth.mockReturnValue({ sub: 'admin-test', role: 'admin' })
    mocks.query.mockResolvedValue({ rows: [] })

    const response = await getBlogList(request('/api/blog?todos=true'))

    expect(response.status).toBe(200)
    expect(mocks.query.mock.calls[0][0]).not.toContain('WHERE publicado = true')
    expect(response.headers.get('cache-control')).toBe('private, no-store')
  })

  it('hides an unpublished post from public detail requests', async () => {
    mocks.query.mockResolvedValue({ rows: [] })

    const response = await getBlogPost(request('/api/blog/42'), {
      params: Promise.resolve({ id: '42' }),
    })

    expect(response.status).toBe(404)
    expect(mocks.query.mock.calls[0][0]).toContain('AND publicado = true')
  })

  it('allows admin detail requests and disables caching', async () => {
    mocks.requireAuth.mockReturnValue({ sub: 'admin-test', role: 'admin' })
    mocks.query.mockResolvedValue({
      rows: [{ id: 42, publicado: false, tags: '[]' }],
    })

    const response = await getBlogPost(request('/api/blog/42'), {
      params: Promise.resolve({ id: '42' }),
    })

    expect(response.status).toBe(200)
    expect(mocks.query.mock.calls[0][0]).not.toContain('AND publicado = true')
    expect(response.headers.get('cache-control')).toBe('private, no-store')
  })
})
