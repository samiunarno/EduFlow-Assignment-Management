import axiosClient from './axiosClient';

export interface AdminStats {
  totalUsers: number;
  pendingApprovals: number;
  totalAssignments: number;
  totalSubmissions: number;
}

export interface MonitorStats {
  assignmentsCreated: number;
  totalSubmissions: number;
  upcomingDeadlines: number;
}

export interface StudentStats {
  assignmentsAvailable: number;
  submitted: number;
  pending: number;
  nextDeadline: string | null;
}

export const statsApi = {
  getAdminStats: async (): Promise<AdminStats> => {
    const response = await axiosClient.get('/stats/admin/overview');
    return response.data;
  },

  getMonitorStats: async (): Promise<MonitorStats> => {
    const response = await axiosClient.get('/stats/monitor/overview');
    return response.data;
  },

  getStudentStats: async (): Promise<StudentStats> => {
    const response = await axiosClient.get('/stats/student/overview');
    return response.data;
  },
};