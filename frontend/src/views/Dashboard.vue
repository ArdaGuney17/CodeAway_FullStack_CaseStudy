<template>
  <div class="h-screen flex overflow-hidden bg-gray-100 font-sans">
    <!-- Sidebar -->
    <div class="hidden md:flex md:flex-shrink-0">
      <div class="flex flex-col w-64">
        <div class="flex flex-col flex-grow bg-[#1C1F26] pt-5 pb-4 overflow-y-auto">
          <div class="flex items-center flex-shrink-0 px-6 mb-10">
            <h1 class="text-white text-xl font-bold tracking-tight uppercase">Codeway</h1>
          </div>
          <nav class="mt-5 flex-1 px-2 space-y-1">
            <a href="#" class="bg-gray-800 text-white group flex items-center px-4 py-3 text-sm font-medium rounded-md">
              <svg class="text-gray-300 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Parameters
            </a>
          </nav>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex flex-col w-0 flex-1 overflow-hidden">
      <header class="bg-white border-b border-gray-200 z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h2 class="text-lg font-bold text-gray-800">Parameters Panel</h2>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-500">{{ authStore.user?.email }}</span>
            <button @click="handleLogout" class="text-xs font-medium text-red-500 hover:text-red-700">Logout</button>
          </div>
        </div>
      </header>

      <main class="flex-1 relative overflow-y-auto focus:outline-none p-4 md:p-8">
        <div class="max-w-4xl mx-auto">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h1 class="text-2xl font-extrabold text-gray-900">App Configuration</h1>
              <p class="mt-1 text-sm text-gray-500">Manage remote config parameters and country-specific overrides.</p>
            </div>
            <button @click="openCreateModal" class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              + New Parameter
            </button>
          </div>

          <div v-if="loading" class="flex justify-center py-12">
            <svg class="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>

          <div v-else-if="configs.length === 0" class="text-center py-12 bg-white rounded-xl border-2 border-dashed border-gray-300">
            <p class="text-gray-500">No parameters found. Click "New Parameter" to get started.</p>
          </div>

          <div v-else class="grid grid-cols-1 gap-4">
            <ParameterCard v-for="config in configs" :key="config.id" :config="config" @edit="openEditModal" />
          </div>
        </div>
      </main>
    </div>

    <!-- Modals -->
    <ParameterModal 
      :is-open="isModalOpen" 
      :config="selectedConfig" 
      :is-editing="isEditing"
      @close="isModalOpen = false"
      @save="handleSave"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { configService } from '../services/configService';
import { useRouter } from 'vue-router';
import ParameterCard from '../components/ParameterCard.vue';
import ParameterModal from '../components/ParameterModal.vue';

const authStore = useAuthStore();
const router = useRouter();

const configs = ref([]);
const loading = ref(true);
const isModalOpen = ref(false);
const isEditing = ref(false);
const selectedConfig = ref(null);

const fetchConfigs = async () => {
  loading.value = true;
  try {
    configs.value = await configService.getAll();
  } catch (error) {
    console.error('Failed to fetch configs:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchConfigs);

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};

const openCreateModal = () => {
  isEditing.value = false;
  selectedConfig.value = null;
  isModalOpen.value = true;
};

const openEditModal = (config) => {
  isEditing.value = true;
  selectedConfig.value = config;
  isModalOpen.value = true;
};

const handleSave = async (formData) => {
  if (isEditing.value) {
    await configService.update(selectedConfig.value.id, formData);
  } else {
    await configService.create(formData);
  }
  isModalOpen.value = false;
  fetchConfigs();
};
</script>
