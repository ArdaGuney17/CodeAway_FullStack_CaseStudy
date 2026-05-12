<template>
  <div class="min-h-screen bg-[#05010D] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <div class="flex justify-center mb-10">
        <div class="w-16 h-16 bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-900/30">
          <span class="text-white font-black text-3xl italic">C</span>
        </div>
      </div>
      <h2 class="text-center text-4xl font-black text-white tracking-tighter uppercase italic italic-bold">
        Codeway Console
      </h2>
      <p class="mt-2 text-center text-sm text-[#8B5CF6] font-bold tracking-widest uppercase">
        Authentication Required
      </p>
    </div>

    <div class="mt-12 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
      <div class="bg-[#0F091A] py-10 px-6 shadow-2xl sm:rounded-3xl sm:px-10 border border-[#1F1235]">
        <form class="space-y-8" @submit.prevent="handleLogin">
          <div class="space-y-1">
            <label for="email" class="block text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">
              EMAIL ADDRESS
            </label>
            <div class="mt-1">
              <input id="email" name="email" type="email" autocomplete="email" required v-model="email"
                placeholder="admin@codeway.com"
                class="appearance-none block w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl shadow-sm placeholder-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent sm:text-sm font-bold transition-all" />
            </div>
          </div>

          <div class="space-y-1">
            <label for="password" class="block text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.2em] ml-1">
              PASSWORD
            </label>
            <div class="mt-1">
              <input id="password" name="password" type="password" autocomplete="current-password" required v-model="password"
                placeholder="••••••••"
                class="appearance-none block w-full px-4 py-3 bg-[#080112] border border-[#1F1235] rounded-xl shadow-sm placeholder-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent sm:text-sm font-bold transition-all" />
            </div>
          </div>

          <div v-if="authStore.error" class="bg-red-900/20 border border-red-900/50 text-red-500 text-[11px] p-3 rounded-lg font-bold">
            {{ authStore.error }}
          </div>

          <div>
            <button type="submit" :disabled="loading"
              class="w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-xl text-xs font-black text-white bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8B5CF6] transition-all transform active:scale-[0.98] tracking-[0.2em] uppercase">
              <span v-if="loading">AUTHENTICATING...</span>
              <span v-else>SIGN IN TO CONSOLE</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    await authStore.login(email.value, password.value);
    router.push('/dashboard');
  } catch (error) {
    console.error('Failed to log in:', error);
  } finally {
    loading.value = false;
  }
};
</script>
