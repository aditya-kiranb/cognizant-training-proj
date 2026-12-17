function getCookie(name) {
  const row = document.cookie.split('; ').find(c => c.startsWith(name + '='));
  return row ? decodeURIComponent(row.split('=')[1]) : '';
}

// Resolves with the server's login response: { username, roles, redirectUrl, ... }
export async function login(username, password) {
  // Any request makes the backend set the XSRF-TOKEN cookie
  await fetch('/api/auth/me', { credentials: 'include' });
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'X-XSRF-TOKEN': getCookie('XSRF-TOKEN') },
    credentials: 'include',
    body: new URLSearchParams({ username, password }),
  });
  if (res.status === 401) throw new Error('Invalid username or password');
  if (!res.ok) throw new Error(`Login failed (${res.status})`);
  return res.json();
}

export async function logout() {
  return fetch('/api/auth/logout', {
    method: 'POST',
    headers: { 'X-XSRF-TOKEN': getCookie('XSRF-TOKEN') },
    credentials: 'include',
  });
}
