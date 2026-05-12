<template>
  <div class="space-y-6 pt-8 border-t border-[#1F1235]">
    <div class="flex items-center justify-between">
      <h4 class="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] flex items-center">
        <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a3 3 0 013 3V16.5a1.5 1.5 0 001.5 1.5h.5m-5.312-1.312a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Audience Overrides
      </h4>
      <div class="flex space-x-4">
        <button 
          @click="getAiSuggestions" 
          type="button" 
          :disabled="aiLoading"
          class="text-[10px] font-black text-amber-500 hover:text-amber-400 transition-colors flex items-center disabled:opacity-50 uppercase tracking-widest"
        >
          <svg v-if="aiLoading" class="animate-spin h-3 w-3 mr-1.5" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-else class="mr-1.5">✨</span>
          AI ASSIST
        </button>
        <button @click="addOverride" type="button" class="text-[10px] font-black text-white hover:text-[#8B5CF6] transition-colors uppercase tracking-widest">
          + ADD REGION
        </button>
      </div>
    </div>

    <!-- AI Suggestion Review Panel -->
    <div v-if="aiSuggestions" class="bg-amber-900/10 border border-amber-900/30 rounded-2xl p-6 space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">Review Suggested Variations</span>
        <button @click="aiSuggestions = null" class="text-amber-700 hover:text-amber-500 transition-colors">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div v-for="(value, country) in aiSuggestions" :key="country" class="flex items-center justify-between bg-[#080112] p-3 rounded-xl border border-amber-900/20">
          <div class="flex items-center space-x-3">
            <span class="text-[10px] font-black px-2 py-1 bg-amber-900/30 text-amber-500 rounded border border-amber-900/20">{{ country }}</span>
            <span class="text-[11px] font-mono font-bold text-gray-300 truncate max-w-[100px]">{{ value }}</span>
          </div>
          <button @click="applySuggestion(country, value)" class="text-[10px] font-black text-green-500 hover:text-green-400 uppercase tracking-widest">APPLY</button>
        </div>
      </div>
      <div class="flex justify-end pt-2">
        <button @click="applyAllSuggestions" class="text-xs font-black text-white bg-amber-700/50 px-6 py-2.5 rounded-xl hover:bg-amber-700 transition-all uppercase tracking-widest border border-amber-600/30">
          APPLY ALL VARIATIONS
        </button>
      </div>
    </div>

    <!-- Validation Error Toast -->
    <Transition name="fade">
      <div v-if="localError" class="bg-red-900/20 border border-red-900/40 p-4 rounded-xl flex items-center space-x-3">
        <svg class="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span class="text-[10px] font-black text-red-500 uppercase tracking-widest">{{ localError }}</span>
      </div>
    </Transition>

    <div class="space-y-4">
      <div v-for="(override, index) in overrides" :key="index" class="flex items-center space-x-4 bg-[#0F091A] p-4 rounded-2xl border border-[#1F1235] group transition-all hover:border-[#8B5CF6]/30">
        <div class="w-24">
          <input 
            v-model="override.country" 
            type="text" 
            placeholder="TR" 
            maxlength="2"
            class="w-full px-4 py-2.5 bg-[#080112] border border-[#1F1235] rounded-xl focus:ring-2 focus:ring-[#8B5CF6] outline-none text-xs font-black uppercase text-center text-white" 
          />
        </div>
        <div class="flex-1">
          <input 
            v-model="override.value" 
            type="text" 
            placeholder="Regional value..." 
            class="w-full px-4 py-2.5 bg-[#080112] border border-[#1F1235] rounded-xl focus:ring-2 focus:ring-[#8B5CF6] outline-none text-xs font-bold text-white font-mono" 
          />
        </div>
        <button @click="removeOverride(index)" class="text-gray-600 hover:text-red-500 transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      <div v-if="overrides.length === 0 && !aiLoading" class="text-center py-10 bg-[#080112] rounded-2xl border-2 border-dashed border-[#1F1235]">
        <p class="text-[10px] font-bold text-gray-600 uppercase tracking-widest">No Regional Overrides Defined</p>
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
const localError = ref('');

function addOverride() {
  props.overrides.push({ country: '', value: '' });
}

function removeOverride(index) {
  props.overrides.splice(index, 1);
}

async function getAiSuggestions() {
  if (!props.configData.key || !props.configData.defaultValue) {
    localError.value = 'Identity Key and Master Value are required for AI generation';
    setTimeout(() => { localError.value = ''; }, 3000);
    return;
  }

  aiLoading.value = true;
  aiSuggestions.value = null;
  localError.value = '';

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
