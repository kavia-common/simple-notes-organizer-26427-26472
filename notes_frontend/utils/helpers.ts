// PUBLIC_INTERFACE
/**
 * Utility functions for the notes application
 */

/**
 * Format a date to a human-readable relative time string
 * @param date - The date to format
 * @returns A human-readable string like "Today", "2 days ago", etc.
 */
export const formatRelativeDate = (date: Date | string): string => {
  const now = new Date()
  const targetDate = new Date(date)
  const diffTime = Math.abs(now.getTime() - targetDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'Today'
  if (diffDays === 2) return 'Yesterday'
  if (diffDays <= 7) return `${diffDays} days ago`
  if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks ago`
  
  return targetDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

/**
 * Format a date to a full date string
 * @param date - The date to format
 * @returns A formatted date string
 */
export const formatFullDate = (date: Date | string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Truncate text to a specified length
 * @param text - The text to truncate
 * @param length - Maximum length
 * @param suffix - Suffix to add when truncated
 * @returns Truncated text
 */
export const truncateText = (text: string, length: number = 100, suffix: string = '...'): string => {
  if (text.length <= length) return text
  return text.substring(0, length).trim() + suffix
}

/**
 * Generate a random color from a predefined palette
 * @returns A hex color string
 */
export const getRandomColor = (): string => {
  const colors = [
    '#EF4444', // Red
    '#F59E0B', // Amber
    '#10B981', // Emerald
    '#3B82F6', // Blue
    '#8B5CF6', // Violet
    '#F97316', // Orange
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#EC4899', // Pink
    '#6366F1'  // Indigo
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

/**
 * Validate note data
 * @param note - Note data to validate
 * @returns Validation result
 */
export const validateNote = (note: { title: string; content: string }): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []
  
  if (!note.title || note.title.trim().length === 0) {
    errors.push('Title is required')
  }
  
  if (note.title && note.title.length > 100) {
    errors.push('Title must be 100 characters or less')
  }
  
  if (!note.content || note.content.trim().length === 0) {
    errors.push('Content is required')
  }
  
  if (note.content && note.content.length > 10000) {
    errors.push('Content must be 10,000 characters or less')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Parse tags from a comma-separated string
 * @param tagsString - Comma-separated tags string
 * @returns Array of cleaned tag strings
 */
export const parseTags = (tagsString: string): string[] => {
  if (!tagsString) return []
  
  return tagsString
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
    .filter((tag, index, array) => array.indexOf(tag) === index) // Remove duplicates
    .slice(0, 10) // Limit to 10 tags
}

/**
 * Generate a unique ID
 * @returns A unique identifier
 */
export const generateId = (): number => {
  return Date.now() + Math.floor(Math.random() * 1000)
}

/**
 * Debounce function for search inputs
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

/**
 * Check if a string is a valid hex color
 * @param color - Color string to validate
 * @returns Whether the color is valid
 */
export const isValidHexColor = (color: string): boolean => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
}

/**
 * Convert text to a URL-friendly slug
 * @param text - Text to convert
 * @returns URL-friendly slug
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
