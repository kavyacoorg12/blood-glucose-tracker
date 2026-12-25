const baseRoute = '/api/reports'

export const REPORT_API_ROUTES = {
  daily: `${baseRoute}/daily`,
  monthToDate: `${baseRoute}/month-to-date`,
  previousMonth: `${baseRoute}/previous-month`,
} as const
