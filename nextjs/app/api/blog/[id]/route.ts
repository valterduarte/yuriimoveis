import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { getDb } from '../../../../lib/db'
import { blogPostUpdateSchema } from '../../../../lib/schemas'
import { CACHE_TAG_BLOG } from '../../../../lib/api'
import { parseBlogTags } from '../../../../lib/blog'
import { buildBlogUpdateAssignments } from '../../../../lib/blogUpdate'
import { badRequest, notFoundJson, parseSchema, requireUser, withErrorHandler } from '../../../../lib/apiHandler'
import { requireAuth } from '../../../../lib/requireAuth'
import { PRIVATE_NO_STORE } from '../../../../lib/cacheHeaders'

type RouteContext = { params: Promise<{ id: string }> }

export const GET = withErrorHandler('GET /api/blog/[id]', async (request: NextRequest, context: RouteContext) => {
  const { id } = await context.params
  const isAdmin = Boolean(requireAuth(request))
  const result = await getDb().query(
    isAdmin
      ? 'SELECT * FROM blog_posts WHERE id = $1'
      : 'SELECT * FROM blog_posts WHERE id = $1 AND publicado = true',
    [id],
  )
  if (!result.rows[0]) return notFoundJson('Post não encontrado')
  const row = result.rows[0]
  return NextResponse.json(
    { ...row, tags: parseBlogTags(row.tags) },
    { headers: isAdmin ? PRIVATE_NO_STORE : undefined },
  )
})

export const PUT = withErrorHandler('PUT /api/blog/[id]', async (request: NextRequest, context: RouteContext) => {
  const user = requireUser(request)
  if (user instanceof NextResponse) return user

  const { id } = await context.params
  const updates = parseSchema(blogPostUpdateSchema, await request.json())
  if (updates instanceof NextResponse) return updates

  const { fields, values } = buildBlogUpdateAssignments(updates)

  if (fields.length === 0) return badRequest('Nenhum campo para atualizar')

  fields.push(`updated_at = NOW()`)

  const result = await getDb().query(
    `UPDATE blog_posts SET ${fields.join(', ')} WHERE id = $${values.length + 1} RETURNING id`,
    [...values, id]
  )
  if (!result.rows[0]) return notFoundJson('Post não encontrado')
  revalidateTag(CACHE_TAG_BLOG)
  return NextResponse.json({ message: 'Post atualizado com sucesso' })
})
