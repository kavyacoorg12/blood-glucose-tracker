const baseRoute = '/api/readings'

export const READING_API_ROUTES = {
  base: baseRoute,
  byDate: `${baseRoute}/date`,
  byId: (readingId: string) => `${baseRoute}/${encodeURIComponent(readingId)}`,
} as const
