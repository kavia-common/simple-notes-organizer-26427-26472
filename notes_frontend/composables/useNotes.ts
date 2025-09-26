// PUBLIC_INTERFACE
/**
 * Composable for managing notes state and operations
 * Provides reactive state and methods for CRUD operations on notes
 */
export const useNotes = () => {
  const notes = ref<Note[]>([])
  const categories = ref<Category[]>([])
  const selectedCategory = ref('all')
  const searchQuery = ref('')

  // Types
  interface Note {
    id: number
    title: string
    content: string
    category: string
    tags: string[]
    createdAt: Date
    updatedAt: Date
  }

  interface Category {
    id: number
    name: string
    color: string
  }

  // Computed properties
  const filteredNotes = computed(() => {
    let filtered = notes.value

    // Filter by category
    if (selectedCategory.value !== 'all') {
      filtered = filtered.filter(note => note.category === selectedCategory.value)
    }

    // Filter by search query
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase().trim()
      filtered = filtered.filter(note => 
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    return filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  })

  const notesByCategory = computed(() => {
    const grouped: Record<string, Note[]> = {}
    notes.value.forEach(note => {
      if (!grouped[note.category]) {
        grouped[note.category] = []
      }
      grouped[note.category].push(note)
    })
    return grouped
  })

  // Methods
  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date()
    }
    notes.value.push(newNote)
    return newNote
  }

  const updateNote = (id: number, updates: Partial<Note>) => {
    const index = notes.value.findIndex(note => note.id === id)
    if (index !== -1) {
      notes.value[index] = {
        ...notes.value[index],
        ...updates,
        updatedAt: new Date()
      }
      return notes.value[index]
    }
    return null
  }

  const deleteNote = (id: number) => {
    const index = notes.value.findIndex(note => note.id === id)
    if (index !== -1) {
      const deletedNote = notes.value.splice(index, 1)[0]
      return deletedNote
    }
    return null
  }

  const getNoteById = (id: number) => {
    return notes.value.find(note => note.id === id)
  }

  const addCategory = (name: string, color?: string) => {
    const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#F97316']
    const newCategory: Category = {
      id: Date.now(),
      name,
      color: color || colors[Math.floor(Math.random() * colors.length)]
    }
    categories.value.push(newCategory)
    return newCategory
  }

  const deleteCategory = (id: number) => {
    const index = categories.value.findIndex(cat => cat.id === id)
    if (index !== -1) {
      const deletedCategory = categories.value.splice(index, 1)[0]
      // Update notes that had this category
      notes.value.forEach(note => {
        if (note.category === deletedCategory.name) {
          note.category = ''
        }
      })
      return deletedCategory
    }
    return null
  }

  const setSelectedCategory = (category: string) => {
    selectedCategory.value = category
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const initializeWithMockData = () => {
    // Initialize categories
    categories.value = [
      { id: 1, name: 'Personal', color: '#3B82F6' },
      { id: 2, name: 'Work', color: '#F59E0B' },
      { id: 3, name: 'Ideas', color: '#10B981' },
      { id: 4, name: 'Tasks', color: '#EF4444' }
    ]

    // Initialize notes
    notes.value = [
      {
        id: 1,
        title: 'Welcome to Notes Organizer',
        content: 'This is your first note in the Ocean Professional themed notes app. You can create, edit, delete, and organize your notes by categories and tags. The interface features a modern design with blue and amber accents.',
        category: 'Personal',
        tags: ['welcome', 'tutorial', 'getting-started'],
        createdAt: new Date('2024-01-15T10:00:00'),
        updatedAt: new Date('2024-01-15T10:00:00')
      },
      {
        id: 2,
        title: 'Project Meeting Notes',
        content: 'Discussed quarterly goals and project timelines. Key points:\n\n- Q1 delivery targets\n- Resource allocation\n- Team restructuring\n- Budget review for next quarter\n\nAction items: Follow up with team leads by Friday.',
        category: 'Work',
        tags: ['meeting', 'quarterly', 'action-items'],
        createdAt: new Date('2024-01-16T14:30:00'),
        updatedAt: new Date('2024-01-16T14:30:00')
      },
      {
        id: 3,
        title: 'Mobile App Ideas',
        content: 'Brainstorming session for new mobile app concepts:\n\n1. Weather app with personalized recommendations\n2. Habit tracker with social features\n3. Local business discovery platform\n4. Personal finance management tool\n\nNext steps: Market research and competitor analysis.',
        category: 'Ideas',
        tags: ['app', 'mobile', 'brainstorming', 'concepts'],
        createdAt: new Date('2024-01-17T09:15:00'),
        updatedAt: new Date('2024-01-17T09:15:00')
      },
      {
        id: 4,
        title: 'Weekly Task List',
        content: 'Tasks for this week:\n\n✓ Complete project proposal\n✓ Review code submissions\n□ Update documentation\n□ Schedule team standup\n□ Prepare presentation slides\n□ Send follow-up emails',
        category: 'Tasks',
        tags: ['weekly', 'todo', 'productivity'],
        createdAt: new Date('2024-01-18T08:00:00'),
        updatedAt: new Date('2024-01-18T16:45:00')
      },
      {
        id: 5,
        title: 'Recipe: Mediterranean Quinoa Bowl',
        content: 'Healthy and delicious quinoa bowl recipe:\n\nIngredients:\n- 1 cup quinoa\n- Cherry tomatoes\n- Cucumber\n- Red onion\n- Feta cheese\n- Olives\n- Lemon vinaigrette\n\nInstructions:\n1. Cook quinoa according to package directions\n2. Chop vegetables\n3. Combine all ingredients\n4. Drizzle with vinaigrette',
        category: 'Personal',
        tags: ['recipe', 'healthy', 'mediterranean', 'quinoa'],
        createdAt: new Date('2024-01-19T12:30:00'),
        updatedAt: new Date('2024-01-19T12:30:00')
      }
    ]
  }

  return {
    // State
    notes: readonly(notes),
    categories: readonly(categories),
    selectedCategory: readonly(selectedCategory),
    searchQuery: readonly(searchQuery),
    
    // Computed
    filteredNotes,
    notesByCategory,
    
    // Methods
    addNote,
    updateNote,
    deleteNote,
    getNoteById,
    addCategory,
    deleteCategory,
    setSelectedCategory,
    setSearchQuery,
    initializeWithMockData
  }
}
