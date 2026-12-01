import { createContext, useContext, type Dispatch, type SetStateAction } from 'react';
import type {
  BystanderTopic,
  DevicePreviewMode,
  GuidanceStepId,
  Language,
  PhoneConnectivity,
  ScreenId,
  SharedIncidentState,
  UserProfile,
  WatchConnectivity,
} from '@/types/sahaaya';

export interface SharedIncidentContextValue {
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addContact: (name: string, phone: string) => boolean;
  removeContact: (id: string) => void;
  completeOnboarding: () => void;
  screen: ScreenId;
  currentStep: GuidanceStepId;
  bystanderTopic: BystanderTopic | null;
  setBystanderTopic: (topic: BystanderTopic | null) => void;
  canGoBack: boolean;
  navigate: (nextScreen: ScreenId, nextStep?: GuidanceStepId) => void;
  goBack: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  voiceReadoutEnabled: boolean;
  setVoiceReadoutEnabled: Dispatch<SetStateAction<boolean>>;
  devicePreview: DevicePreviewMode;
  setDevicePreview: (mode: DevicePreviewMode) => void;
  incident: SharedIncidentState;
  startEmergency: (mode: 'self' | 'bystander', source?: 'phone' | 'watch') => void;
  setPhoneConnectivity: (mode: PhoneConnectivity) => void;
  setWatchConnectivity: (mode: WatchConnectivity) => void;
  triggerCellularVoiceDemo: () => void;
  triggerCellularSmsDemo: () => void;
  retryConnectivity: () => void;
  triggerWatchSosCountdown: () => void;
  cancelWatchSos: () => void;
  triggerFallDetectionDemo: () => void;
  respondFallOkay: () => void;
  respondFallHelp: () => void;
  markIncidentResolved: () => void;
  resetDemo: () => void;
}

export const SharedIncidentContext = createContext<SharedIncidentContextValue | null>(null);

export function useSharedIncident(): SharedIncidentContextValue {
  const ctx = useContext(SharedIncidentContext);
  if (!ctx) {
    throw new Error('useSharedIncident must be used within SharedIncidentProvider');
  }
  return ctx;
}
