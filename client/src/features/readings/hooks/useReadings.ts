import { useCallback, useEffect, useState } from 'react'
import { readingApi } from '../../../services/api/readingApi'
import type { ICreateReadingInput, IReadingDto, IUpdateReadingInput } from '../../../types/dtos/reading'

export function useReadings(selectedDate: string) {
  const [allReadings, setAllReadings] = useState<IReadingDto[]>([])
  const [readings, setReadings] = useState<IReadingDto[]>([])
  const [error, setError] = useState('')
  const [refreshVersion, setRefreshVersion] = useState(0)
  const [loadedVersion, setLoadedVersion] = useState(-1)
  const [loadedDate, setLoadedDate] = useState('')
  const isLoading = loadedVersion !== refreshVersion || loadedDate !== selectedDate

  useEffect(() => {
    let active = true

    Promise.all([
      readingApi.getAllReadings(),
      readingApi.getReadingsByDate(selectedDate),
    ])
      .then(([all, selected]) => {
        if (!active) return
        setAllReadings(all)
        setReadings(selected)
        setError('')
      })
      .catch((caught: unknown) => {
        if (active) setError(caught instanceof Error ? caught.message : 'Could not load readings.')
      })
      .finally(() => {
        if (!active) return
        setLoadedDate(selectedDate)
        setLoadedVersion(refreshVersion)
      })

    return () => {
      active = false
    }
  }, [refreshVersion, selectedDate])

  const refresh = useCallback(() => {
    setError('')
    setRefreshVersion((version) => version + 1)
  }, [])

  const createReading = useCallback(async (input: ICreateReadingInput) => {
    const created = await readingApi.createReading(input)
    refresh()
    return created
  }, [refresh])

  const updateReading = useCallback(async (readingId: string, input: IUpdateReadingInput) => {
    const updated = await readingApi.updateReading(readingId, input)
    refresh()
    return updated
  }, [refresh])

  const deleteReading = useCallback(async (readingId: string) => {
    await readingApi.deleteReading(readingId)
    refresh()
  }, [refresh])

  return { readings, allReadings, isLoading, error, refresh, createReading, updateReading, deleteReading }
}
