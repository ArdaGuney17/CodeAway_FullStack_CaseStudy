<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" @click="$emit('close')"></div>

    <!-- Modal Content -->
    <div class="relative bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-2xl transform transition-all flex flex-col max-h-[90vh]">
      <!-- Header -->
      <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
        <h3 class="text-xl font-bold text-gray-900">
          {{ isEditing ? 'Edit Parameter' : 'Create New Parameter' }}
        </h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Body -->
      <div class="p-6 overflow-y-auto flex-1 space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div class="space-y-1">
            <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">Parameter Key</label>
            <input 
              v-model="form.key" 
              :disabled="isEditing" 
              type="text" 
              placeholder="e.g. latest_version"
              class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all disabled:bg-gray-50" 
            />
          </div>
          <div class="space-y-1">
            <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">Value Type</label>
            <select v-model="form.type" class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              <option value="string">String</option>
              <option value="number">Number</option>
              <option value="json">JSON</option>
            </select>
          </div>
        </div>

        <div class="space-y-1">
          <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">Default Value</label>
          <textarea 
            v-model="form.defaultValue" 
            rows="3" 
            placeholder="Enter the default value..."
            class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm"
          ></textarea>
        </div>

        <div class="space-y-1">
          <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">Description</label>
          <input 
            v-model="form.description" 
            type="text" 
            placeholder="What is this parameter for?"
            class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
          />
        </div>

        <!-- Country Overrides -->
        <CountryOverridesPanel 
          :overrides="overridesList" 
          :config-data="form" 
        />

        <div v-if="error" class="bg-red-50 text-red-600 text-xs p-4 rounded-lg border border-red-100 font-medium">
          {{ error }}
        </div>
      </div>

      <!-- Footer -->
      <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end space-x-3 sticky bottom-0 z-10">
        <button @click="$emit('close')" class="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors">
          Cancel
        </button>
        <button 
          @click="save" 
          :disabled="loading" 
          class="px-6 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 transition-all"
        >
          {{ loading ? 'Saving...' : 'Save Parameter' }}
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
