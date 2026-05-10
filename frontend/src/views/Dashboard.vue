<template>
  <div class="h-screen flex overflow-hidden bg-gray-100">
    <!-- Sidebar -->
    <div class="flex flex-col w-64 bg-[#1C1F26] border-r border-gray-800">
      <div class="flex items-center justify-center h-16 bg-[#15171C]">
        <span class="text-white font-bold text-lg uppercase tracking-wider">Codeway</span>
      </div>
      <div class="flex flex-col flex-1 overflow-y-auto">
        <nav class="flex-1 px-2 py-4 space-y-1">
          <a href="#" class="bg-gray-800 text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md">
            <!-- Icon -->
            <svg class="text-gray-300 mr-3 flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Parameters
          </a>
        </nav>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex flex-col w-0 flex-1 overflow-hidden">
      <header class="w-full bg-white shadow-sm h-16 flex items-center justify-between px-6 border-b border-gray-200">
        <h1 class="text-xl font-semibold text-gray-800">Parameters</h1>
        <button @click="handleLogout" class="text-sm font-medium text-gray-500 hover:text-gray-700">Logout</button>
      </header>

      <main class="flex-1 relative z-0 overflow-y-auto focus:outline-none p-6">
        <div class="max-w-7xl mx-auto">
          <!-- Parameter cards will go here -->
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-4">Configuration Parameters</h2>
            <p class="text-sm text-gray-500 mb-6">Manage application configuration parameters below.</p>
            
            <div class="border-t border-gray-200 py-4">
              <p class="text-gray-400 italic">Parameter list will be implemented in Day 3.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};
</script>
