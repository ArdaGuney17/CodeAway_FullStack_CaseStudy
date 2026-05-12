import { auth } from '../firebase';

const API_URL = import.meta.env.VITE_API_URL;

const getHeaders = async () => {
  const user = auth.currentUser;
  if (!user) throw new Error('Not authenticated');
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const configService = {
  async getAll() {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/api/configs`, { headers });
    if (!response.ok) throw new Error('Failed to fetch configs');
    return response.json();
  },

  async update(id, data) {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/api/configs/${id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to update config');
    }
    return response.json();
  },

  async create(data) {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/api/configs`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create config');
    return response.json();
  },

  async getAiSuggestions(payload) {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/api/ai/suggest`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to get AI suggestions');
    }
    return response.json();
  },

  async delete(id) {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/api/configs/${id}`, {
      method: 'DELETE',
      headers
    });
    if (!response.ok) throw new Error('Failed to delete config');
  }
};
