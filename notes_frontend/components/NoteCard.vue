<template>
  <div
    :class="[
      'bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer group',
      viewMode === 'list' ? 'flex items-center p-4' : 'p-6'
    ]"
    @click="editNote"
  >
    <div :class="viewMode === 'list' ? 'flex-1' : ''">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-semibold text-gray-900 truncate">{{ note.title }}</h3>
        <div class="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            @click.stop="editNote"
            class="p-1 text-gray-400 hover:text-blue-500 transition-colors duration-200"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
          </button>
          <button
            @click.stop="deleteNote"
            class="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <p :class="[
        'text-gray-600 mb-4',
        viewMode === 'list' ? 'line-clamp-1' : 'line-clamp-3'
      ]">
        {{ note.content }}
      </p>
      
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {{ note.category }}
          </span>
          <div v-if="note.tags" class="flex space-x-1">
            <span
              v-for="tag in note.tags.slice(0, 2)"
              :key="tag"
              class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
        <time class="text-xs text-gray-500">
          {{ formatDate(note.updatedAt) }}
        </time>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  note: Object,
  viewMode: String
})

const emit = defineEmits(['edit', 'delete'])

const editNote = () => {
  emit('edit', props.note)
}

const deleteNote = () => {
  if (confirm('Are you sure you want to delete this note?')) {
    emit('delete', props.note.id)
  }
}

const formatDate = (date) => {
  const now = new Date()
  const noteDate = new Date(date)
  const diffTime = Math.abs(now - noteDate)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'Today'
  if (diffDays === 2) return 'Yesterday'
  if (diffDays <= 7) return `${diffDays} days ago`
  
  return noteDate.toLocaleDateString()
}
</script>

<style scoped>
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
</style>
