<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <AppHeader @search="handleSearch" />
    <div class="flex h-screen pt-16">
      <AppSidebar 
        :categories="categories" 
        :selected-category="selectedCategory"
        @category-selected="handleCategorySelect"
        @add-category="handleAddCategory"
      />
      <main class="flex-1 p-6 overflow-auto">
        <NotesGrid 
          :notes="filteredNotes"
          @edit-note="handleEditNote"
          @delete-note="handleDeleteNote"
        />
        <FloatingAddButton @click="handleAddNote" />
      </main>
    </div>
    
    <!-- Note Modal -->
    <NoteModal 
      v-if="showModal"
      :note="editingNote"
      :categories="categories"
      @save="handleSaveNote"
      @close="handleCloseModal"
    />
  </div>
</template>

<script setup>
const {
  notes,
  categories,
  selectedCategory,
  filteredNotes,
  addNote,
  updateNote,
  deleteNote,
  addCategory,
  setSelectedCategory,
  setSearchQuery,
  initializeWithMockData
} = useNotes()

const showModal = ref(false)
const editingNote = ref(null)

// Methods
const handleCategorySelect = (category) => {
  setSelectedCategory(category)
}

const handleAddCategory = (categoryName) => {
  addCategory(categoryName)
}

const handleAddNote = () => {
  editingNote.value = null
  showModal.value = true
}

const handleEditNote = (note) => {
  editingNote.value = { ...note }
  showModal.value = true
}

const handleDeleteNote = (noteId) => {
  if (confirm('Are you sure you want to delete this note?')) {
    deleteNote(noteId)
  }
}

const handleSaveNote = (noteData) => {
  if (editingNote.value) {
    // Update existing note
    updateNote(editingNote.value.id, noteData)
  } else {
    // Add new note
    addNote(noteData)
  }
  handleCloseModal()
}

const handleCloseModal = () => {
  showModal.value = false
  editingNote.value = null
}

const handleSearch = (query) => {
  setSearchQuery(query)
}

// Initialize with mock data on mount
onMounted(() => {
  initializeWithMockData()
})
</script>
