<template>
  <div class="space-y-4 pt-4 border-t border-gray-100">
    <div class="flex items-center justify-between">
      <h4 class="text-sm font-bold text-gray-900 flex items-center">
        <svg class="w-4 h-4 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a3 3 0 013 3V16.5a1.5 1.5 0 001.5 1.5h.5m-5.312-1.312a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Country Overrides
      </h4>
      <div class="flex space-x-3">
        <button 
          @click="getAiSuggestions" 
          type="button" 
          :disabled="aiLoading"
          class="text-xs font-bold text-amber-600 hover:text-amber-800 transition-colors flex items-center disabled:opacity-50"
        >
          <svg v-if="aiLoading" class="animate-spin h-3 w-3 mr-1" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-else class="mr-1">✨</span>
          AI SUGGEST
        </button>
        <button @click="addOverride" type="button" class="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
          + ADD COUNTRY
        </button>
      </div>
    </div>

    <!-- AI Suggestion Review Panel -->
    <div v-if="aiSuggestions" class="bg-amber-50 border border-amber-100 rounded-lg p-4 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-amber-800 uppercase tracking-tight">Review AI Suggestions</span>
        <button @click="aiSuggestions = null" class="text-amber-400 hover:text-amber-600">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div v-for="(value, country) in aiSuggestions" :key="country" class="flex items-center justify-between bg-white/50 p-2 rounded border border-amber-100">
          <div class="flex items-center space-x-2">
            <span class="text-[10px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded">{{ country }}</span>
            <span class="text-xs font-mono truncate max-w-[100px]">{{ value }}</span>
          </div>
          <button @click="applySuggestion(country, value)" class="text-[10px] font-bold text-green-600 hover:text-green-800">APPLY</button>
        </div>
      </div>
      <div class="flex justify-end pt-2">
        <button @click="applyAllSuggestions" class="text-xs font-bold text-white bg-amber-600 px-3 py-1.5 rounded hover:bg-amber-700 transition-colors">
          APPLY ALL
        </button>
      </div>
    </div>

    <div class="space-y-3">
      <div v-for="(override, index) in overrides" :key="index" class="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
        <div class="w-24">
          <input 
            v-model="override.country" 
            type="text" 
            placeholder="TR" 
            maxlength="2"
            class="w-full px-3 py-1.5 border border-gray-200 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-xs font-bold uppercase text-center" 
          />
        </div>
        <div class="flex-1">
          <input 
            v-model="override.value" 
            type="text" 
            placeholder="Override Value" 
            class="w-full px-3 py-1.5 border border-gray-200 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-xs font-mono" 
          />
        </div>
        <button @click="removeOverride(index)" class="text-gray-400 hover:text-red-500 transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      <div v-if="overrides.length === 0 && !aiLoading" class="text-center py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
        <p class="text-xs text-gray-400">No country overrides configured.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { configService } from '../services/configService';

const props = defineProps({
  overrides: {
    type: Array,
    required: true
  },
  configData: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['update:overrides']);

const aiLoading = ref(false);
const aiSuggestions = ref(null);

function addOverride() {
  props.overrides.push({ country: '', value: '' });
}

function removeOverride(index) {
  props.overrides.splice(index, 1);
}

async function getAiSuggestions() {
  if (!props.configData.key || !props.configData.defaultValue) {
    alert('Please enter a Key and Default Value first.');
    return;
  }

  aiLoading.value = true;
  aiSuggestions.value = null;

  try {
    const countries = ['TR', 'US', 'DE', 'FR', 'GB'];
    const response = await configService.getAiSuggestions({
      key: props.configData.key,
      description: props.configData.description,
      defaultValue: props.configData.defaultValue,
      type: props.configData.type,
      countries
    });
    aiSuggestions.value = response.suggestions;
  } catch (error) {
    console.error('Failed to get AI suggestions:', error);
    alert('Failed to get AI suggestions. Please try again.');
  } finally {
    aiLoading.value = false;
  }
}

function applySuggestion(country, value) {
  // Check if country already exists
  const existing = props.overrides.find(o => o.country.toUpperCase() === country);
  if (existing) {
    existing.value = value;
  } else {
    props.overrides.push({ country, value });
  }
  
  // Remove from suggestions
  delete aiSuggestions.value[country];
  if (Object.keys(aiSuggestions.value).length === 0) {
    aiSuggestions.value = null;
  }
}

function applyAllSuggestions() {
  for (const [country, value] of Object.entries(aiSuggestions.value)) {
    const existing = props.overrides.find(o => o.country.toUpperCase() === country);
    if (existing) {
      existing.value = value;
    } else {
      props.overrides.push({ country, value });
    }
  }
  aiSuggestions.value = null;
}
</script>
