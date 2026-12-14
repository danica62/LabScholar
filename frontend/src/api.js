import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
});

// uz svaki zahtev se šalje token prijavljenog korisnika, ako postoji
api.interceptors.request.use((zahtev) => {
  const token = localStorage.getItem('token');
  if (token) {
    zahtev.headers.Authorization = 'Bearer ' + token;
  }
  return zahtev;
});

export function porukaGreske(greska) {
  if (greska.response && greska.response.data && greska.response.data.greska) {
    return greska.response.data.greska;
  }
  return 'Server trenutno nije dostupan';
}

export default api;
