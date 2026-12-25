const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function localDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatReadingDate(date: string): string {
  const [year, month, day] = date.slice(0, 10).split('-')
  const monthName = monthNames[Number(month) - 1]
  return monthName ? `${day} ${monthName} ${year}` : date
}
