<template>
  <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-semibold text-gray-900">Categories</h2>
        <button
          @click="showAddCategory = true"
          class="p-1 text-gray-400 hover:text-blue-500 transition-colors duration-200"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
        </button>
      </div>
      
      <nav class="space-y-2">
        <button
          @click="selectCategory('all')"
          :class="[
            'w-full flex items-center px-3 py-2 text-left rounded-lg transition-all duration-200',
            selectedCategory === 'all'
              ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
              : 'text-gray-700 hover:bg-gray-50'
          ]"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
          All Notes
        </button>
        
        <button
          v-for="category in categories"
          :key="category.id"
          @click="selectCategory(category.name)"
          :class="[
            'w-full flex items-center px-3 py-2 text-left rounded-lg transition-all duration-200',
            selectedCategory === category.name
              ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
              : 'text-gray-700 hover:bg-gray-50'
          ]"
        >
          <div
            class="w-4 h-4 rounded-full mr-3"
            :style="{ backgroundColor: category.color }"
          ></div>
          {{ category.name }}
        </button>
      </nav>
    </div>
    
    <!-- Add Category Modal -->
    <div
      v-if="showAddCategory"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="showAddCategory = false"
    >
      <div
        class="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4"
        @click.stop
      >
        <h3 class="text-lg font-semibold mb-4">Add New Category</h3>
        <input
          v-model="newCategoryName"
          type="text"
          placeholder="Category name"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          @keyup.enter="addCategory"
        />
        <div class="flex justify-end space-x-3 mt-4">
          <button
            @click="showAddCategory = false"
            class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            @click="addCategory"
            class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  categories: Array,
  selectedCategory: String
})

const emit = defineEmits(['category-selected', 'add-category'])

const showAddCategory = ref(false)
const newCategoryName = ref('')

const selectCategory = (category) => {
  emit('category-selected', category)
}

const addCategory = () => {
  if (newCategoryName.value.trim()) {
    emit('add-category', newCategoryName.value.trim())
    newCategoryName.value = ''
    showAddCategory.value = false
  }
}
</script>
