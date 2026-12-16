import axios from 'axios';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

const client = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });

client.interceptors.request.use((config) => {
  // Add auth token from storage if available
  return config;
});

export const api = {
  getShipments: () => client.get('/api/shipments').then((r) => r.data),
  getShipmentDetail: (id: string) => client.get(`/api/shipments/${id}`).then((r) => r.data),
  updateShipmentStatus: (id: string, status: string) =>
    client.patch(`/api/shipments/${id}/status`, { status }).then((r) => r.data),
};
