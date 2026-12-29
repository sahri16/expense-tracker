export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch('http://localhost:5000/api' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}