// it will use localhost when doing dev and api.aubreyannphotography.com when deployed
export const API_URL = import.meta.env.DEV ? 'http://localhost:8787' : 'https://api.aubreyannphotography.com'