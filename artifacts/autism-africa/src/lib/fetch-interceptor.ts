// Intercept all fetch requests to automatically inject the auth token
// This allows the generated Orval API client to work seamlessly with our AuthContext

const originalFetch = window.fetch;

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const token = localStorage.getItem('auth_token');
  
  // Extract URL string from various input types
  const url = typeof input === 'string' 
    ? input 
    : (input instanceof Request ? input.url : input.toString());
  
  // If we have a token and it's an API request, inject the token
  if (token && url.startsWith('/api')) {
    init = init || {};
    init.headers = {
      ...init.headers,
      'Authorization': `Bearer ${token}`
    };
  }
  
  return originalFetch(input, init);
};

export {};
