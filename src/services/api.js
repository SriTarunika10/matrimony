const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export function getFullAssetUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function getAuthHeaders() {
  const token = localStorage.getItem('vm_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(res) {
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errData = await res.json();
      message = errData.detail || errData.message || message;
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }
  return res.json();
}

function normalizeProfile(profile) {
  if (!profile) return profile;
  return {
    ...profile,
    photo: getFullAssetUrl(profile.photo),
    jaatagamPreviewUrl: getFullAssetUrl(profile.jaatagamPreviewUrl),
  };
}

export const api = {
  // ─── Auth ──────────────────────────────────────────────
  async login(identifier, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password }),
    });
    const data = await handleResponse(res);
    if (data.access_token) {
      localStorage.setItem('vm_token', data.access_token);
    }
    return data;
  },

  async logout() {
    localStorage.removeItem('vm_token');
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
    } catch {
      // ignore network error on logout
    }
  },

  // ─── Profiles (Member View) ────────────────────────────
  async getProfiles(filters = {}) {
    const params = new URLSearchParams();
    if (filters.gender) params.set('gender', filters.gender);
    if (filters.district) params.set('district', filters.district);
    if (filters.search) params.set('search', filters.search);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE_URL}/profiles${qs}`, {
      headers: getAuthHeaders(),
    });
    const list = await handleResponse(res);
    return list.map(normalizeProfile);
  },

  async getProfile(id) {
    const res = await fetch(`${API_BASE_URL}/profiles/${encodeURIComponent(id)}`, {
      headers: getAuthHeaders(),
    });
    const data = await handleResponse(res);
    return normalizeProfile(data);
  },

  async createProfile(profilePayload) {
    const res = await fetch(`${API_BASE_URL}/profiles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(profilePayload),
    });
    const data = await handleResponse(res);
    return normalizeProfile(data);
  },

  // ─── Admin ─────────────────────────────────────────────
  async getAdminProfiles(status = '') {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    const res = await fetch(`${API_BASE_URL}/admin/profiles${qs}`, {
      headers: getAuthHeaders(),
    });
    const list = await handleResponse(res);
    return list.map(normalizeProfile);
  },

  async approveProfile(id, approvedBy = 'Admin - Vadalur Office') {
    const res = await fetch(`${API_BASE_URL}/admin/profiles/${encodeURIComponent(id)}/approve`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ approved_by: approvedBy }),
    });
    const data = await handleResponse(res);
    return normalizeProfile(data);
  },

  async rejectProfile(id, reason) {
    const res = await fetch(`${API_BASE_URL}/admin/profiles/${encodeURIComponent(id)}/reject`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ reason }),
    });
    const data = await handleResponse(res);
    return normalizeProfile(data);
  },

  // ─── Uploads ───────────────────────────────────────────
  async uploadPhoto(file) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE_URL}/upload/photo`, {
      method: 'POST',
      body: formData,
    });
    const data = await handleResponse(res);
    return {
      ...data,
      fullUrl: getFullAssetUrl(data.url),
    };
  },

  async uploadJaatagam(file) {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE_URL}/upload/jaatagam`, {
      method: 'POST',
      body: formData,
    });
    const data = await handleResponse(res);
    return {
      ...data,
      fullUrl: getFullAssetUrl(data.url),
    };
  },
};
