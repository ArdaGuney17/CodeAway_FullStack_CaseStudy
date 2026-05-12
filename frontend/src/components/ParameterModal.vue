<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" @click="$emit('close')"></div>

    <!-- Modal Content -->
    <div class="relative bg-[#0F091A] rounded-3xl shadow-2xl overflow-hidden w-full max-w-2xl transform transition-all flex flex-col max-h-[90vh] border border-[#1F1235]">
      <!-- Header -->
      <div class="px-8 py-6 border-b border-[#1F1235] flex items-center justify-between bg-[#0F091A] sticky top-0 z-10">
        <div>
          <h3 class="text-xl font-black text-white tracking-tight uppercase italic italic-bold">
            {{ isEditing ? 'Modify Parameter' : 'Register Parameter' }}
          </h3>
          <p class="text-[10px] text-[#8B5CF6] font-black uppercase tracking-[0.2em] mt-1">System Configuration</p>
        </div>
        <button @click="$emit('close')" class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222] transition-all border border-[#1F1235]">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Body -->
      <div class="p-8 overflow-y-auto flex-1 space-y-8 custom-scrollbar">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div class="space-y-2">
            <label class="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">Identity Key</label>
            <input 
              v-model="form.key" 
              :disabled="isEditing" 
              type="text" 
              placeholder="e.g. LATEST_VERSION"
              class="w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl text-white font-bold focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent outline-none transition-all disabled:opacity-50" 
            />
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">Data Schema</label>
            <select v-model="form.type" class="w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl text-white font-bold focus:ring-2 focus:ring-[#8B5CF6] outline-none transition-all appearance-none cursor-pointer">
              <option value="string">String Literal</option>
              <option value="number">Numeric Value</option>
              <option value="json">JSON Structure</option>
            </select>
          </div>
        </div>

        <div class="space-y-2">
          <label class="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">Master Value</label>
          <textarea 
            v-model="form.defaultValue" 
            rows="3" 
            placeholder="Define the global fallback value..."
            class="w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl text-white font-mono text-sm focus:ring-2 focus:ring-[#8B5CF6] outline-none transition-all"
          ></textarea>
        </div>

        <div class="space-y-2">
          <label class="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">Documentation</label>
          <input 
            v-model="form.description" 
            type="text" 
            placeholder="Context for this configuration..."
            class="w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl text-white font-bold focus:ring-2 focus:ring-[#8B5CF6] outline-none transition-all" 
          />
        </div>

        <!-- Country Overrides -->
        <CountryOverridesPanel 
          :overrides="overridesList" 
          :config-data="form" 
        />

        <div v-if="error" class="bg-red-900/20 text-red-500 text-xs p-4 rounded-xl border border-red-900/40 font-bold uppercase tracking-wider">
          {{ error }}
        </div>
      </div>

      <!-- Footer -->
      <div class="px-8 py-6 bg-[#080112] border-t border-[#1F1235] flex items-center justify-end space-x-4 sticky bottom-0 z-10">
        <button @click="$emit('close')" class="px-6 py-3 text-xs font-black text-gray-500 hover:text-white transition-colors uppercase tracking-widest">
          Discard
        </button>
        <button 
          @click="save" 
          :disabled="loading" 
          class="px-10 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white text-xs font-black rounded-xl shadow-xl shadow-purple-900/20 hover:opacity-90 disabled:opacity-50 transition-all active:scale-95 uppercase tracking-widest"
        >
          {{ loading ? 'PROCESSING...' : (isEditing ? 'COMMIT CHANGES' : 'CREATE PARAMETER') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, reactive } from 'vue';
import CountryOverridesPanel from './CountryOverridesPanel.vue';

const props = defineProps({
  isOpen: Boolean,
  config: Object,
  isEditing: Boolean
});

const emit = defineEmits(['close', 'save']);

const form = reactive({
  key: '',
  type: 'string',
  defaultValue: '',
  description: '',
  version: 0
});

const overridesList = ref([]);
const error = ref('');
const loading = ref(false);

watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    if (props.config) {
      form.key = props.config.key;
      form.type = props.config.type;
      form.defaultValue = props.config.defaultValue;
      form.description = props.config.description;
      form.version = props.config.version;
      
      overridesList.value = Object.entries(props.config.countryOverrides || {}).map(([country, value]) => ({
        country,
        value
      }));
    } else {
      form.key = '';
      form.type = 'string';
      form.defaultValue = '';
      form.description = '';
      form.version = 0;
      overridesList.value = [];
    }
    error.value = '';
  }
});

// The addOverride and removeOverride functions are now inside CountryOverridesPanel.vue

async function save() {
  if (!form.key || !form.defaultValue) {
    error.value = 'Key and Default Value are required';
    return;
  }

  // Convert list back to object
  const countryOverrides = {};
  for (const item of overridesList.value) {
    if (!item.country) {
      error.value = 'Country code cannot be empty';
      return;
    }
    countryOverrides[item.country.toUpperCase()] = item.value;
  }

  loading.value = true;
  error.value = '';
  
  try {
    await emit('save', { 
      ...form, 
      countryOverrides 
    });
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>
