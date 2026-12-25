import { useCallback, useEffect, useState } from 'react'
import { readingApi } from '../../../services/api/readingApi'
import type { ICreateReadingInput, IReadingDto, IUpdateReadingInput } from '../../../types/dtos/reading'

export function useReadings(selectedDate: string) {
  const [allReadings, setAllReadings] = useState<IReadingDto[]>([])
  const [readings, setReadings] = useState<IReadingDto[]>([])
  const [allReadingsError, setAllReadingsError] = useState<{ message: string; version: number } | null>(null)
  const [selectedReadingsError, setSelectedReadingsError] = useState<{ message: string; date: string; version: number } | null>(null)
  const [refreshVersion, setRefreshVersion] = useState(0)
  const [allLoadedVersion, setAllLoadedVersion] = useState(-1)
  const [selectedLoadedVersion, setSelectedLoadedVersion] = useState(-1)
  const [loadedDate, setLoadedDate] = useState('')
  const isLoading =
    allLoadedVersion !== refreshVersion ||
    selectedLoadedVersion !== refreshVersion ||
    loadedDate !== selectedDate

  useEffect(() => {
    let active = true

    readingApi.getAllReadings()
      .then((all) => {
        if (!active) return
        setAllReadings(all)
        setAllReadingsError(null)
      })
      .catch((caught: unknown) => {
        if (!active) return
        setAllReadings([])
        setAllReadingsError({
          message: caught instanceof Error ? caught.message : 'Could not load readings.',
          version: refreshVersion,
        })
      })
      .finally(() => {
        if (!active) return
        setAllLoadedVersion(refreshVersion)
      })

    return () => {
      active = false
    }
  }, [refreshVersion])

  useEffect(() => {
    let active = true

    readingApi.getReadingsByDate(selectedDate)
      .then((selected) => {
        if (!active) return
        setReadings(selected)
        setSelectedReadingsError(null)
      })
      .catch((caught: unknown) => {
        if (!active) return
        setReadings([])
        setSelectedReadingsError({
          message: caught instanceof Error ? caught.message : 'Could not load readings.',
          date: selectedDate,
          version: refreshVersion,
        })
      })
      .finally(() => {
        if (!active) return
        setLoadedDate(selectedDate)
        setSelectedLoadedVersion(refreshVersion)
      })

    return () => {
      active = false
    }
  }, [refreshVersion, selectedDate])

  const refresh = useCallback(() => {
    setAllReadingsError(null)
    setSelectedReadingsError(null)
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

  return {
    readings,
    allReadings,
    isLoading,
    error:
      (allReadingsError?.version === refreshVersion ? allReadingsError.message : '') ||
      (selectedReadingsError?.date === selectedDate && selectedReadingsError.version === refreshVersion
        ? selectedReadingsError.message
        : ''),
    refresh,
    createReading,
    updateReading,
    deleteReading,
  }
}
