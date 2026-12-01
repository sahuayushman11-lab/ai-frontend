export type SupportedLanguage = 'en' | 'hi' | 'hinglish';

export type AgentCategory =
  | 'education'
  | 'civic_services'
  | 'farming'
  | 'healthcare'
  | 'accessibility'
  | 'disaster_response'
  | 'general';

export type EventStatus = 'pending' | 'running' | 'completed' | 'failed' | 'waiting_for_approval';

export interface AccessibilityPreferences {
  largeFont: boolean;
  highContrast: boolean;
  simplifiedMode: boolean;
  voiceEnabled: boolean;
  screenReaderHints: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  preferredLanguage: SupportedLanguage;
  accessibilityPreferences: AccessibilityPreferences;
  createdAt?: string;
}

export interface AgentEvent {
  id: string;
  session_id: string;
  step_number: number;
  task_name: string;
  tool_name: string | null;
  status: EventStatus;
  observation: string;
  error_details?: string | null;
  created_at: string;
}

export interface ExecutionPlanStep {
  step: number;
  title: string;
  description: string;
  status: 'pending' | 'completed';
}

export interface OfficialLink {
  title: string;
  url: string;
  isOfficialDomain: boolean;
  verificationStatus: string;
  requiredDocuments?: string[];
}

export interface WeatherSummary {
  status: 'success' | 'failed';
  locationName: string;
  current: {
    temperatureC: number;
    apparentTemperatureC: number | null;
    precipitationMm: number;
    windSpeedKmh: number;
    condition: string;
  } | null;
  dailyForecast: Array<{
    date: string;
    tempMaxC: number;
    tempMinC: number;
    precipitationSumMm: number;
  }>;
  error: string | null;
}

export interface NearbyServicesSummary {
  status: 'success' | 'partial' | 'failed';
  center: {
    displayName: string;
    latitude: number;
    longitude: number;
    osmMapUrl: string;
  } | null;
  facilities: Array<{
    name: string;
    amenity: string;
    latitude: number;
    longitude: number;
    address: string | null;
    osmUrl: string;
  }>;
  error: string | null;
}

export interface FinalAgentResponse {
  summary: string;
  findings: string[];
  explanation: string;
  actionPlan: ExecutionPlanStep[];
  clarificationQuestions: string[];
  officialLinks: OfficialLink[];
  weatherSummary?: WeatherSummary | null;
  nearbyServices?: NearbyServicesSummary | null;
  uncertaintyWarnings: string[];
  disclaimer: string;
  language: SupportedLanguage;
  usedGemini: boolean;
  requiresApproval: boolean;
  approvalRequestId?: string | null;
}

export interface AgentSession {
  id: string;
  user_id: string;
  goal: string;
  category: AgentCategory;
  status: string;
  language: SupportedLanguage;
  context_json: Record<string, unknown>;
  final_response_json: FinalAgentResponse | null;
  duration_ms?: number | null;
  created_at: string;
}

export interface CommunityResource {
  id: string;
  title: string;
  category: Exclude<AgentCategory, 'general'>;
  description: string;
  state: string;
  district: string;
  language: string;
  official_url: string;
  eligibility_summary: string;
  required_documents: string[];
  verification_status: 'verified' | 'needs_review' | 'sample_record';
  last_verified_at: string;
}

export interface ApprovalRequest {
  id: string;
  user_id: string;
  session_id: string;
  action_description: string;
  risk_level: 'low' | 'medium' | 'high';
  approval_status: 'pending' | 'approved' | 'rejected';
  approved_at: string | null;
  created_at: string;
}

export interface ImpactMetrics {
  measured: {
    usersAssisted: number;
    totalSessions: number;
    successfulSessions: number;
    verifiedResourcesCatalogCount: number;
    userSavedResourcesCount: number;
    officialServiceReferrals: number;
    averageSessionDurationMs: number | null;
    feedbackCount: number;
    averageRating: number | null;
    languageBreakdown: Record<SupportedLanguage, number>;
  };
  pilotTargets: {
    targetUsersAssisted: number;
    targetDistrictsInMP: number;
    targetCompletionRatePercent: number;
    note: string;
  };
  storageMode: 'supabase_postgres' | 'local_fallback';
}
