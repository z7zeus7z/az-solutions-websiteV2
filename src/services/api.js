import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api',timeout:12000,headers:{'Content-Type':'application/json'}});
export async function submitInquiry(payload){const {data}=await api.post('/inquiries',payload);return data;}
export default api;
