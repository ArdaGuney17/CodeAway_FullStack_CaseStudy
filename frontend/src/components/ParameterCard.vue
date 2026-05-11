<template>
  <div class="bg-white border border-gray-200 rounded-lg shadow-sm mb-4 overflow-hidden">
    <div class="p-4 flex items-center justify-between">
      <div class="flex-1 min-w-0">
        <h3 class="text-sm font-bold text-gray-900 truncate">{{ config.key }}</h3>
        <p class="text-xs text-gray-500 truncate">{{ config.description || 'No description' }}</p>
      </div>
      <div class="ml-4 flex-shrink-0 flex items-center space-x-2">
        <span class="px-2 py-1 text-[10px] font-medium bg-gray-100 text-gray-600 rounded uppercase tracking-wider">
          {{ config.type }}
        </span>
        <button @click="$emit('edit', config)" class="p-1 text-gray-400 hover:text-indigo-600">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>
    </div>
    <div class="px-4 py-3 bg-gray-50 border-t border-gray-200 flex items-center text-xs text-gray-500">
      <span class="font-medium mr-2">Default:</span>
      <span class="truncate font-mono text-indigo-600">{{ config.defaultValue }}</span>
      <div v-if="Object.keys(config.countryOverrides || {}).length > 0" class="ml-auto flex items-center">
        <span class="flex h-2 w-2 rounded-full bg-green-400 mr-1"></span>
        {{ Object.keys(config.countryOverrides).length }} Overrides
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  config: {
    type: Object,
    required: true
  }
});
defineEmits(['edit']);
</script>
