import axios from 'axios';
import {
  AgentCategory,
  AgentEvent,
  AgentSession,
  ApprovalRequest,
  CommunityResource,
  FinalAgentResponse,
  ImpactMetrics,
  SupportedLanguage,
  UserProfile,
} from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '';

export const apiClient = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 30000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('jansahayak_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  async register(payload: {
    email: string;
    password: string;
    fullName: string;
    preferredLanguage: SupportedLanguage;
  }): Promise<{ token: string; user: UserProfile }> {
    const { data } = await apiClient.post('/auth/register', payload);
    return data;
  },
  async login(payload: { email: string; password: string }): Promise<{ token: string; user: UserProfile }> {
    const { data } = await apiClient.post('/auth/login', payload);
    return data;
  },
  async me(): Promise<{ user: UserProfile }> {
    const { data } = await apiClient.get('/auth/me');
    return data;
  },
  async updatePreferences(payload: Partial<UserProfile>): Promise<{ user: UserProfile }> {
    const { data } = await apiClient.patch('/auth/preferences', payload);
    return data;
  },
};

export const agentApi = {
  async start(
    payload: {
      goal: string;
      category?: AgentCategory;
      language?: SupportedLanguage;
      context?: Record<string, unknown>;
    },
    asyncMode = true
  ): Promise<{
    session: AgentSession;
    events?: AgentEvent[];
    finalResponse?: FinalAgentResponse;
  }> {
    const { data } = await apiClient.post(`/agent/start?async=${asyncMode}`, payload);
    return data;
  },
  async getSession(sessionId: string): Promise<{
    session: AgentSession;
    events: AgentEvent[];
    actionPlans: Array<{ id: string; plan_json: Record<string, unknown>; completion_status: string }>;
  }> {
    const { data } = await apiClient.get(`/agent/session/${sessionId}`);
    return data;
  },
  async continueSession(
    sessionId: string,
    payload: { answer?: string; contextUpdates?: Record<string, unknown>; approvalId?: string }
  ): Promise<{
    session: AgentSession;
    events: AgentEvent[];
    finalResponse: FinalAgentResponse;
  }> {
    const { data } = await apiClient.post(`/agent/session/${sessionId}/continue`, payload);
    return data;
  },
  getSseUrl(sessionId: string): string {
    const token = localStorage.getItem('jansahayak_token') || '';
    return `${API_BASE}/api/agent/session/${sessionId}/events?token=${encodeURIComponent(token)}`;
  },
};

export const resourcesApi = {
  async list(params?: {
    category?: string;
    state?: string;
    district?: string;
    language?: string;
    q?: string;
  }): Promise<{ resources: CommunityResource[]; total: number; sourceStore: string }> {
    const { data } = await apiClient.get('/resources', { params });
    return data;
  },
  async save(resourceId: string): Promise<{ resource: CommunityResource }> {
    const { data } = await apiClient.post('/resources/save', { resourceId });
    return data;
  },
};

export const approvalsApi = {
  async list(): Promise<{ approvals: ApprovalRequest[] }> {
    const { data } = await apiClient.get('/approvals');
    return data;
  },
  async approve(id: string): Promise<{ approval: ApprovalRequest }> {
    const { data } = await apiClient.post(`/approvals/${id}/approve`);
    return data;
  },
  async reject(id: string): Promise<{ approval: ApprovalRequest }> {
    const { data } = await apiClient.post(`/approvals/${id}/reject`);
    return data;
  },
};

export const dashboardApi = {
  async summary(): Promise<{
    profile: UserProfile | null;
    recentSessions: AgentSession[];
    savedResources: CommunityResource[];
    pendingApprovalsCount: number;
    impact: ImpactMetrics;
  }> {
    const { data } = await apiClient.get('/dashboard/summary');
    return data;
  },
  async history(): Promise<{
    sessions: AgentSession[];
    savedResources: CommunityResource[];
    approvals: ApprovalRequest[];
  }> {
    const { data } = await apiClient.get('/dashboard/history');
    return data;
  },
  async submitFeedback(payload: { sessionId?: string; rating: number; helpful: boolean; comment?: string }) {
    const { data } = await apiClient.post('/dashboard/feedback', payload);
    return data;
  },
};

export const toolsApi = {
  async weather(location: string) {
    const { data } = await apiClient.get('/tools/weather', { params: { location } });
    return data;
  },
  async nearbyServices(location: string, type = 'all') {
    const { data } = await apiClient.get('/tools/nearby-services', { params: { location, type } });
    return data;
  },
};
