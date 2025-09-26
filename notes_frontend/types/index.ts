// Type definitions for the notes application

export interface Note {
  id: number
  title: string
  content: string
  category: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: number
  name: string
  color: string
}

export interface NoteFormData {
  title: string
  content: string
  category: string
  tags: string[]
}

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export type ViewMode = 'grid' | 'list'
