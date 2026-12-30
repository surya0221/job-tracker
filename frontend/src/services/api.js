import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api/applications',
});

export const getApplications = (params) => API.get('/', { params });
export const createApplication = (data) => API.post('/', data);
export const updateApplication = (id, data) => API.put(`/${id}`, data);
export const deleteApplication = (id) => API.delete(`/${id}`);
