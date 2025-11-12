import axiosClient from './axiosClient';

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  deadline: string;
  createdBy: string;
  createdAt: string;
}

export interface Submission {
  _id: string;
  assignmentId: string;
  studentId: string;
  filename: string;
  emailMessageId: string;
  uploadedAt: string;
}

export const assignmentApi = {
  getAll: async (): Promise<Assignment[]> => {
    const response = await axiosClient.get('/assignments');
    return response.data;
  },

  getById: async (id: string): Promise<Assignment> => {
    const response = await axiosClient.get(`/assignments/${id}`);
    return response.data;
  },

  create: async (data: Omit<Assignment, '_id' | 'createdBy' | 'createdAt'>) => {
    const response = await axiosClient.post('/assignments', data);
    return response.data;
  },

  update: async (id: string, data: Partial<Assignment>) => {
    const response = await axiosClient.put(`/assignments/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await axiosClient.delete(`/assignments/${id}`);
    return response.data;
  },

  submit: async (assignmentId: string, file: File) => {
    const formData = new FormData();
    formData.append('pdf', file);
    
    const response = await axiosClient.post(`/assignments/${assignmentId}/submit`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getSubmissions: async (assignmentId: string): Promise<Submission[]> => {
    const response = await axiosClient.get(`/assignments/${assignmentId}/submissions`);
    return response.data;
  },

  getMySubmission: async (assignmentId: string): Promise<Submission | null> => {
    try {
      const response = await axiosClient.get(`/assignments/${assignmentId}/my-submission`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },
};