<template>
  <div class="bg-[#0F091A] border border-[#1F1235] rounded-2xl shadow-sm hover:shadow-xl hover:shadow-purple-900/5 transition-all duration-300 overflow-hidden group">
    <div class="p-5 flex items-center justify-between">
      <div class="flex-1 min-w-0">
        <div class="flex items-center space-x-2 mb-1">
          <h3 class="text-sm font-black text-white uppercase tracking-wider truncate">{{ config.key }}</h3>
          <span class="px-1.5 py-0.5 text-[8px] font-black bg-[#080112] text-[#8B5CF6] rounded border border-[#1F1235] uppercase">
            {{ config.type }}
          </span>
        </div>
        <p class="text-[11px] text-gray-500 font-medium truncate leading-relaxed">{{ config.description || 'No system description provided' }}</p>
      </div>
      <div class="ml-4 flex-shrink-0">
        <button @click="$emit('edit', config)" class="w-8 h-8 flex items-center justify-center bg-[#080112] text-gray-400 hover:text-white hover:bg-[#8B5CF6] rounded-lg transition-all border border-[#1F1235] group-hover:border-[#333]">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>
    </div>
    <div class="px-5 py-3.5 bg-[#05010D] border-t border-[#1F1235] flex items-center text-[10px]">
      <span class="font-bold text-gray-600 mr-2 uppercase tracking-tighter">Value:</span>
      <span class="truncate font-mono font-bold text-gray-300">{{ config.defaultValue }}</span>
      <div v-if="Object.keys(config.countryOverrides || {}).length > 0" class="ml-auto flex items-center text-[#EC4899] font-black">
        <span class="flex h-1.5 w-1.5 rounded-full bg-[#EC4899] mr-1.5 shadow-[0_0_8px_rgba(236,72,153,0.5)]"></span>
        {{ Object.keys(config.countryOverrides).length }} OVERRIDES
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
