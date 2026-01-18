const BASE_URL = 'http://localhost:3030'; 

export async function fetchEntries() {
  const res = await fetch(`${BASE_URL}/entries`);
  if (!res.ok) {
    throw new Error(`Failed to fetch entries: ${res.statusText}`);
  }
  return res.json();
}

export async function createEntry(data: any) {
  const res = await fetch(`${BASE_URL}/entries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `Failed to create entry: ${res.statusText}`);
  }
  
  return res.json();
}
