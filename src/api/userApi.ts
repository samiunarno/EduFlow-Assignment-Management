import axiosClient from './axiosClient';
import { User } from '../context/AuthContext';

export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await axiosClient.get('/users');
    return response.data;
  },

  getPending: async (): Promise<User[]> => {
    const response = await axiosClient.get('/users/pending');
    return response.data;
  },

  approve: async (userId: string) => {
    const response = await axiosClient.post(`/users/${userId}/approve`);
    return response.data;
  },

  updateRole: async (userId: string, role: string) => {
    const response = await axiosClient.patch(`/users/${userId}/role`, { role });
    return response.data;
  },

  delete: async (userId: string) => {
    const response = await axiosClient.delete(`/users/${userId}`);
    return response.data;
  },
};