<template>
  <div v-if="isOpen" class="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" @click="$emit('close')"></div>
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
      
      <div class="inline-block align-middle bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
              <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                {{ isEditing ? 'Edit Parameter' : 'New Parameter' }}
              </h3>
              
              <div class="mt-6 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Key</label>
                    <input v-model="form.key" :disabled="isEditing" type="text" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700">Type</label>
                    <select v-model="form.type" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                      <option value="string">String</option>
                      <option value="number">Number</option>
                      <option value="json">JSON</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700">Default Value</label>
                  <textarea v-model="form.defaultValue" rows="2" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm font-mono"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700">Description</label>
                  <input v-model="form.description" type="text" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>

                <!-- Country Overrides Section -->
                <div class="pt-4 border-t border-gray-200">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-sm font-bold text-gray-900">Country Overrides</h4>
                    <button @click="addOverride" type="button" class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                      + Add Country
                    </button>
                  </div>
                  
                  <div class="space-y-3 max-h-48 overflow-y-auto pr-2">
                    <div v-for="(val, country) in form.countryOverrides" :key="country" class="flex items-center space-x-2">
                      <div class="w-20">
                        <input v-model="countryKeys[country]" type="text" placeholder="TR" class="block w-full border border-gray-300 rounded-md shadow-sm py-1 px-2 text-xs focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 uppercase" @change="updateCountryKey(country, $event.target.value)" />
                      </div>
                      <div class="flex-1">
                        <input v-model="form.countryOverrides[country]" type="text" placeholder="Value" class="block w-full border border-gray-300 rounded-md shadow-sm py-1 px-2 text-xs focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 font-mono" />
                      </div>
                      <button @click="removeOverride(country)" class="text-red-500 hover:text-red-700">
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div v-if="Object.keys(form.countryOverrides).length === 0" class="text-center py-4 text-xs text-gray-400 italic">
                      No country overrides added yet.
                    </div>
                  </div>
                </div>

                <div v-if="error" class="text-red-500 text-xs bg-red-50 p-2 rounded border border-red-200">
                  {{ error }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button @click="save" type="button" :disabled="loading" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm">
            {{ loading ? 'Saving...' : 'Save' }}
          </button>
          <button @click="$emit('close')" type="button" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, reactive } from 'vue';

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
  countryOverrides: {},
  version: 0
});

const countryKeys = ref({});
const error = ref('');
const loading = ref(false);

watch(() => props.config, (newConfig) => {
  if (newConfig) {
    form.key = newConfig.key;
    form.type = newConfig.type;
    form.defaultValue = newConfig.defaultValue;
    form.description = newConfig.description;
    form.countryOverrides = { ...newConfig.countryOverrides };
    form.version = newConfig.version;
    
    // Initialize mapping of country IDs to keys
    countryKeys.value = {};
    Object.keys(newConfig.countryOverrides).forEach(k => {
      countryKeys.value[k] = k;
    });
  } else {
    resetForm();
  }
}, { immediate: true });

function resetForm() {
  form.key = '';
  form.type = 'string';
  form.defaultValue = '';
  form.description = '';
  form.countryOverrides = {};
  form.version = 0;
  countryKeys.value = {};
  error.value = '';
}

function addOverride() {
  const tempId = `temp_${Date.now()}`;
  form.countryOverrides[tempId] = '';
  countryKeys.value[tempId] = '';
}

function updateCountryKey(oldKey, newKey) {
  const val = form.countryOverrides[oldKey];
  delete form.countryOverrides[oldKey];
  form.countryOverrides[newKey] = val;
  delete countryKeys.value[oldKey];
  countryKeys.value[newKey] = newKey;
}

function removeOverride(key) {
  delete form.countryOverrides[key];
  delete countryKeys.value[key];
}

async function save() {
  if (!form.key || !form.defaultValue) {
    error.value = 'Key and Default Value are required';
    return;
  }
  
  // Check for empty country keys
  if (Object.keys(form.countryOverrides).some(k => !k || k.startsWith('temp_'))) {
    error.value = 'All country codes must be filled in (e.g. TR, US)';
    return;
  }

  loading.value = true;
  error.value = '';
  
  try {
    await emit('save', { ...form });
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>
