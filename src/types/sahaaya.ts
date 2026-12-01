export type Language = 'en' | 'hi' | 'te';

/**
 * Predictable in-app emergency simulation states.
 * Every active state after initiation is strictly a simulated DEMO state.
 */
export type EmergencyCallState =
  | 'idle'
  | 'dialing'
  | 'connected_demo'
  | 'location_shared_demo'
  | 'responder_assigned_demo'
  | 'responder_en_route_demo';

export type NetworkDemoMode = 'online' | 'cellular_only' | 'no_signal';

export type WearableChannelMode =
  'none' | 'cellular_watch' | 'standalone_button' | 'bluetooth_only';

export type BystanderTopic = 'heart' | 'road' | 'unsure';

export type ScreenId =
  | 'home'
  | 'self_sos'
  | 'bystander_select'
  | 'bystander_call'
  | 'guidance'
  | 'offline_helper'
  | 'wearable_demo'
  | 'profile';

export type GuidanceStepId =
  // Pathway A: Heart attack / cardiac emergency
  | 'heart_signs'
  | 'heart_awake_q'
  | 'heart_unsure_check'
  | 'heart_rest'
  | 'heart_comfortable'
  | 'heart_keep_watching'
  | 'heart_breathing_q'
  | 'heart_normal_breathing_wait'
  | 'heart_breathing_unsure'
  | 'heart_cpr'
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

export interface UserProfile {
  name: string;
  contacts: EmergencyContact[];
  healthNote: string;
}

export interface EmergencySimulationState {
  callState: EmergencyCallState;
  customLabel: string | null;
  mode: 'self' | 'bystander' | null;
  networkMode: NetworkDemoMode;
  offlineVoiceAttempted: boolean;
  offlineSmsAttempted: boolean;
  savedLocallyAt: string | null;
  lastKnownLandmark: string;
  lastKnownAt: string;
  wearableChannel: WearableChannelMode;
}
