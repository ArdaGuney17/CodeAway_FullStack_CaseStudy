import { defineStore } from 'pinia';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: true,
    error: null,
  }),
  actions: {
    async init() {
      return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
          this.user = user;
          this.loading = false;
          resolve(user);
        });
      });
    },
    async login(email, password) {
      this.error = null;
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err) {
        this.error = err.message;
        throw err;
      }
    },
    async logout() {
      await signOut(auth);
      this.user = null;
    }
  }
});
