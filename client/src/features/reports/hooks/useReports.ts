import { useCallback, useEffect, useState } from 'react'
import { reportApi } from '../../../services/api/reportApi'
import type { IDailyReportDto, IMonthlyReportDto } from '../../../types/api/report'

export function useReports(date: string) {
  const [daily, setDaily] = useState<IDailyReportDto | null>(null)
  const [monthToDate, setMonthToDate] = useState<IMonthlyReportDto | null>(null)
  const [previousMonth, setPreviousMonth] = useState<IMonthlyReportDto | null>(null)
  const [error, setError] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)
  const [loadedVersion, setLoadedVersion] = useState(-1)
  const [loadedDate, setLoadedDate] = useState('')
  const isLoading = loadedDate !== date || loadedVersion !== requestVersion

  useEffect(() => {
    let active = true

    Promise.all([
      reportApi.getDailyReport(date),
      reportApi.getMonthToDateReport(date),
      reportApi.getPreviousMonthReport(date),
    ])
      .then(([dailyReport, monthReport, previousMonthReport]) => {
        if (!active) return
        setDaily(dailyReport)
        setMonthToDate(monthReport)
        setPreviousMonth(previousMonthReport)
        setError('')
      })
      .catch((caught: unknown) => {
        if (!active) return
        setDaily(null)
        setMonthToDate(null)
        setPreviousMonth(null)
        setError(caught instanceof Error ? caught.message : 'Could not load report data.')
      })
      .finally(() => {
        if (!active) return
        setLoadedDate(date)
        setLoadedVersion(requestVersion)
      })

    return () => {
      active = false
    }
  }, [date, requestVersion])

  const refresh = useCallback(() => {
    setError('')
    setRequestVersion((version) => version + 1)
  }, [])

  return { daily, monthToDate, previousMonth, isLoading, error, refresh }
}
