import axios from 'axios';
import { getToken } from '../../../auth/auth';

const api = axios.create({
  baseURL: 'https://bulk-email-tool-backend-v04p.onrender.com/api/v1',
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

// api.interceptors.response.use(
//     (res) => res,
//     (error) => {
//         if (error.response?.status === 401) {
//             localStorage.clear();
//             window.location, href = '/login';

//         }
//         return Promise.reject(error)
//     }
// )

// api.interceptors.request.use((config) => {
//   const token = getToken();
//   if (token) {
//     config.headers.Authorization = token;
//   }
//   return config;
// });

export const fetchGroupsApi = () => {
  return api.get('/user/viewgroups', {
    headers: {
      'Cache-Control': 'no-cache',
      Pragma: 'no-cache',
    },
  });
};

// export const sendBulkEmails = (payload) => {
//     api.post('/emails/bulk',payload)
// }

export const sendMailApi = (payload) => {
  return api.post('/user/sendmail', payload);
};
