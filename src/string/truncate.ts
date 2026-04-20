export const truncate = (text: string, length: number = 100): string => {
  if (!text) return ""
  return text.length > length
    ? text.slice(0, length).trim() + "..."
    : text
}