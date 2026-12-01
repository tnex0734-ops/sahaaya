export type Language = 'en' | 'hi' | 'te';

/**
 * Separated emergency incident dimensions (Section 12).
 */
export type EmergencyIncidentStatus =
  | 'idle'
  | 'created'
  | 'calling'
  | 'connected_demo'
  | 'request_received_demo'
  | 'responder_assigned_demo'
  | 'responder_en_route_demo'
  | 'arrived_demo'
  | 'resolved';

export type ContactNotificationStatus =
  'idle' | 'sending' | 'sent_demo' | 'delivered_demo' | 'acknowledged_demo' | 'failed';

export type ConnectivityMode =
  'internet_available' | 'cellular_available' | 'phone_relay' | 'independent_lte' | 'offline';

export type PhoneConnectivity = 'internet_available' | 'cellular_available' | 'offline';
export type WatchConnectivity = 'phone_relay' | 'independent_lte' | 'offline';

export type DevicePreviewMode = 'phone' | 'watch';
export type BystanderTopic = 'heart' | 'road' | 'unsure';

export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'self_sos'
  | 'bystander_select'
  | 'bystander_call'
  | 'guidance'
  | 'offline_helper'
  | 'profile';

export type GuidanceStepId =
  // Pathway A: Heart attack / cardiac emergency
  | 'heart_signs'
  | 'heart_call_reminder'
  | 'heart_awake_q'
  | 'heart_unsure_check'
  | 'heart_rest'
  | 'heart_comfortable'
  | 'heart_keep_watching'
  | 'heart_breathing_q'
  | 'heart_normal_breathing_wait'
  | 'heart_breathing_unsure'
  | 'heart_cpr_setup'
  | 'heart_cpr_compress'
  | 'heart_aed'
  // Pathway B: Road accident / bleeding injury
  | 'road_safe'
  | 'road_find_bleeding'
  | 'road_direct_pressure'
  | 'road_embedded_object'
  | 'road_secure_dressing'
  | 'road_bleeding_continues'
  | 'road_spinal_still'
  | 'road_monitor'
  // Pathway C: Not sure guided triage
  | 'unsure_safe';

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}

export interface ContactDeliveryRecord {
  contactId: string;
  name: string;
  phone: string;
  status: ContactNotificationStatus;
  updatedAt: string | null;
  deliveredAt: string | null;
  acknowledgedAt: string | null;
}

export interface UserProfile {
  name: string;
  contacts: EmergencyContact[];
  conditions: string;
  allergies: string;
  healthNote: string;
  onboardingCompleted: boolean;
}

export interface SharedIncidentState {
  incidentStatus: EmergencyIncidentStatus;
  locationSharedDemo: boolean;
  locationSharedAt: string | null;
  contactStatus: ContactNotificationStatus;
  contactRecords: ContactDeliveryRecord[];
  phoneConnectivity: PhoneConnectivity;
  watchConnectivity: WatchConnectivity;
  activeConnectivity: ConnectivityMode;
  sourceDevice: 'phone' | 'watch' | null;
  mode: 'self' | 'bystander' | null;
  offlineVoiceAttempted: boolean;
  offlineSmsAttempted: boolean;
  savedLocallyAt: string | null;
  lastKnownLandmark: string;
  lastKnownAt: string;
  watchBatteryPercent: number;
  watchHoldActive: boolean;
  watchCountdownSeconds: number | null;
  fallDetectedDemo: boolean;
  fallCountdownSeconds: number | null;
  lastErrorReason: string | null;
}
