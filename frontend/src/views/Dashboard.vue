<template>
  <div class="h-screen flex overflow-hidden bg-[#05010D] font-sans text-[#F5F5F5]">
    <!-- Sidebar -->
    <div class="hidden md:flex md:flex-shrink-0">
      <div class="flex flex-col w-72">
        <div class="flex flex-col flex-grow bg-[#080112] border-r border-[#1F1235] pt-8 pb-4 overflow-y-auto">
          <div class="flex items-center flex-shrink-0 px-8 mb-12">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] rounded-xl flex items-center justify-center shadow-lg shadow-purple-900/20">
                <span class="text-white font-black text-xl italic">C</span>
              </div>
              <h1 class="text-white text-2xl font-black tracking-tighter uppercase italic">Codeway</h1>
            </div>
          </div>
          <nav class="mt-5 flex-1 px-4 space-y-2">
            <a href="#" class="bg-gradient-to-r from-[#8B5CF6]/10 to-transparent text-white group flex items-center px-4 py-3.5 text-sm font-bold rounded-xl border border-[#8B5CF6]/20 shadow-sm">
              <svg class="text-[#8B5CF6] mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Parameters
            </a>
          </nav>
          
          <div class="mt-auto px-4 pb-4">
            <div class="bg-[#161616] rounded-2xl p-4 border border-[#262626]">
              <div class="flex items-center space-x-3 mb-4">
                <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-[10px] font-bold">
                  {{ authStore.user?.email?.substring(0, 2).toUpperCase() }}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-bold truncate text-white">{{ authStore.user?.email }}</p>
                  <p class="text-[10px] text-gray-500 font-medium">Administrator</p>
                </div>
              </div>
              <button @click="handleLogout" class="w-full py-2 text-xs font-bold text-gray-400 hover:text-white hover:bg-[#222] rounded-lg transition-all border border-transparent hover:border-[#333]">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex flex-col w-0 flex-1 overflow-hidden">
      <header class="bg-[#05010D]/80 backdrop-blur-md border-b border-[#1F1235] z-20">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div>
            <h2 class="text-sm font-black text-[#8B5CF6] uppercase tracking-[0.2em]">Console</h2>
            <p class="text-lg font-bold text-white">Parameters Management</p>
          </div>
          <div class="flex items-center space-x-4">
             <button @click="openCreateModal" class="inline-flex items-center px-6 py-2.5 rounded-xl text-sm font-black text-white bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] hover:opacity-90 transition-all shadow-lg shadow-purple-900/20 active:scale-95">
              <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
              </svg>
              NEW PARAMETER
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 relative overflow-y-auto focus:outline-none p-6 lg:p-10 bg-[#05010D]">
        <div class="max-w-5xl mx-auto">
          <div v-if="loading" class="flex flex-col items-center justify-center py-24 space-y-4">
            <div class="w-12 h-12 border-4 border-[#1F1235] border-t-[#8B5CF6] rounded-full animate-spin"></div>
            <p class="text-sm font-bold text-gray-500 tracking-widest uppercase">Synchronizing...</p>
          </div>

          <div v-else-if="configs.length === 0" class="flex flex-col items-center justify-center py-32 bg-[#111] rounded-3xl border border-[#222] border-dashed">
            <div class="w-16 h-16 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-6 border border-[#262626]">
              <svg class="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-white mb-2">No Parameters Configured</h3>
            <p class="text-gray-500 text-sm mb-8 text-center max-w-xs">Start managing your app's remote configurations by creating your first parameter.</p>
            <button @click="openCreateModal" class="px-8 py-3 bg-[#1A1A1A] text-white text-sm font-bold rounded-xl border border-[#262626] hover:bg-[#222] transition-all">
              Initialize First Parameter
            </button>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      @delete="handleDelete"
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

const handleDelete = () => {
  isModalOpen.value = false;
  fetchConfigs();
};
</script>
