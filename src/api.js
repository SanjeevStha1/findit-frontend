const API_BASE = 'http://127.0.0.1:8000/api';

export function getAccessToken() {
  return localStorage.getItem('access_token');
}

export function isLoggedIn() {
  return !!getAccessToken();
}

export function logout() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

export async function login(username, password) {
  const response = await fetch(`${API_BASE}/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Invalid username or password');
  }

  const data = await response.json();
  localStorage.setItem('access_token', data.access);
  localStorage.setItem('refresh_token', data.refresh);
  return data;
}

async function refreshAccessToken() {
  const refreshToken = localStorage.getItem('refresh_token');
  if (!refreshToken) return null;

  const response = await fetch(`${API_BASE}/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!response.ok) return null;

  const data = await response.json();
  localStorage.setItem('access_token', data.access);
  return data.access;
}

export async function apiFetch(path, options = {}) {
  let token = getAccessToken();

  let response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  // If the access token expired, try refreshing once and retry the request
  if (response.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
          Authorization: `Bearer ${newToken}`,
        },
      });
    }
  }

  return response;
}

export async function register(username, email, password) {
  const response = await fetch(`${API_BASE}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(Object.values(data).flat().join(' '));
  }

  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_BASE}/categories/`);
  return response.json();
}

export async function createItem(itemData) {
  const response = await apiFetch('/items/', {
    method: 'POST',
    body: JSON.stringify(itemData),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(JSON.stringify(data));
  }

  return response.json();
}

export async function getCloudinarySignature() {
  const response = await apiFetch('/cloudinary-signature/');
  return response.json();
}

export async function uploadImageToCloudinary(file) {
  const { signature, timestamp, cloud_name, api_key } = await getCloudinarySignature();

  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', api_key);
  formData.append('timestamp', timestamp);
  formData.append('signature', signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!response.ok) {
    throw new Error('Image upload failed');
  }

  const data = await response.json();
  return data.secure_url; // the public HTTPS URL of the uploaded image
}

export async function attachImageToItem(itemId, imageUrl) {
  const response = await apiFetch(`/items/${itemId}/images/`, {
    method: 'POST',
    body: JSON.stringify({ image_url: imageUrl }),
  });

  if (!response.ok) {
    throw new Error('Failed to attach image to item');
  }

  return response.json();
}

export async function getItems(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      params.append(key, value);
    }
  });

  const response = await fetch(`${API_BASE}/items/?${params.toString()}`);
  return response.json();
}

export async function getItem(id) {
  const token = getAccessToken();
  const response = await fetch(`${API_BASE}/items/${id}/`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok) {
    throw new Error('Report not found');
  }
  return response.json();
}

export async function submitClaim(itemId, verificationAnswer) {
  const response = await apiFetch(`/items/${itemId}/claim/`, {
    method: 'POST',
    body: JSON.stringify({ verification_answer: verificationAnswer }),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(JSON.stringify(data));
  }
  return response.json();
}

export async function getMyClaims() {
  const response = await apiFetch('/claims/mine/');
  return response.json();
}

export async function getReceivedClaims() {
  const response = await apiFetch('/claims/received/');
  return response.json();
}

export async function updateClaimStatus(claimId, status, handoffDetails = '') {
  const response = await apiFetch(`/claims/${claimId}/`, {
    method: 'PATCH',
    body: JSON.stringify({ status, handoff_details: handoffDetails }),
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(JSON.stringify(data));
  }
  return response.json();
}

export async function getMatches(itemId) {
  const response = await fetch(`${API_BASE}/items/${itemId}/matches/`);
  return response.json();
}

export async function getNotifications() {
  const response = await apiFetch('/notifications/');
  return response.json();
}

export async function markNotificationRead(id) {
  const response = await apiFetch(`/notifications/${id}/mark-read/`, {
    method: 'PATCH',
    body: JSON.stringify({}),
  });
  return response.json();
}

export async function getMyItems() {
  const response = await apiFetch('/items/mine/');
  return response.json();
}

export async function markAllNotificationsRead() {
  const response = await apiFetch('/notifications/mark-all-read/', {
    method: 'POST',
  });
  return response.json();
} 

export async function resolveItem(itemId) {
  const response = await apiFetch(`/items/${itemId}/resolve/`, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Failed to mark item as resolved');
  }
  return response.json();
}