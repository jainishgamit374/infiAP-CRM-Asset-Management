import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getMe = () => API.get('/auth/me');
export const changePassword = (data) => API.post('/auth/change-password', data);

// User APIs
export const getUsers = () => API.get('/users');
export const getUser = (id) => API.get(`/users/${id}`);
export const createUser = (data) => API.post('/users', data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const getAuditLogs = () => API.get('/users/audit-logs');

// Lead APIs
export const getLeads = (params) => API.get('/leads', { params });
export const getLead = (id) => API.get(`/leads/${id}`);
export const createLead = (data) => API.post('/leads', data);
export const updateLead = (id, data) => API.put(`/leads/${id}`, data);
export const deleteLead = (id) => API.delete(`/leads/${id}`);
export const getLeadStats = () => API.get('/leads/stats/summary');

// Client APIs
export const getClients = (params) => API.get('/clients', { params });
export const getClient = (id) => API.get(`/clients/${id}`);
export const createClient = (data) => API.post('/clients', data);
export const updateClient = (id, data) => API.put(`/clients/${id}`, data);
export const deleteClient = (id) => API.delete(`/clients/${id}`);
export const getExpiringContracts = (days) => API.get(`/clients/expiring-contracts`, { params: { days } });
export const addContact = (clientId, data) => API.post(`/clients/${clientId}/contacts`, data);
export const updateContact = (contactId, data) => API.put(`/clients/contacts/${contactId}`, data);
export const deleteContact = (contactId) => API.delete(`/clients/contacts/${contactId}`);

// Asset APIs
export const getAssets = (params) => API.get('/assets', { params });
export const getAsset = (id) => API.get(`/assets/${id}`);
export const createAsset = (data) => API.post('/assets', data);
export const updateAsset = (id, data) => API.put(`/assets/${id}`, data);
export const deleteAsset = (id) => API.delete(`/assets/${id}`);
export const assignAsset = (id, data) => API.post(`/assets/${id}/assign`, data);
export const returnAsset = (id) => API.post(`/assets/${id}/return`);
export const approveAssignment = (id) => API.post(`/assets/assignments/${id}/approve`);
export const getAssignments = (params) => API.get('/assets/assignments', { params });
export const addMaintenance = (id, data) => API.post(`/assets/${id}/maintenance`, data);
export const getMaintenance = (params) => API.get('/assets/maintenance', { params });
export const getExpiringWarranties = (days) => API.get(`/assets/expiring-warranty`, { params: { days } });
export const getExpiringAMC = (days) => API.get(`/assets/expiring-amc`, { params: { days } });

// Report APIs
export const getLeadConversionReport = (params) => API.get('/reports/lead-conversion', { params });
export const getSalesPerformanceReport = (params) => API.get('/reports/sales-performance', { params });
export const getMonthlyRevenueReport = (year) => API.get('/reports/monthly-revenue', { params: { year } });
export const getAssetReport = (params) => API.get('/reports/assets', { params });
export const getAssetAllocationReport = () => API.get('/reports/asset-allocation');
export const getMaintenanceCostReport = (params) => API.get('/reports/maintenance-cost', { params });
export const getPipelineReport = () => API.get('/reports/pipeline');
export const getTargetAchievementReport = (year) => API.get('/reports/target-achievement', { params: { year } });

// Dashboard APIs
export const getDashboardOverview = () => API.get('/dashboard/overview');
export const getCRMSummary = () => API.get('/dashboard/crm-summary');
export const getAssetSummary = () => API.get('/dashboard/asset-summary');

export default API;
