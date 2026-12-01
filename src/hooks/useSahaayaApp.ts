import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  BystanderTopic,
  EmergencyCallState,
  EmergencySimulationState,
  GuidanceStepId,
  Language,
  NetworkDemoMode,
  ScreenId,
  UserProfile,
  WearableChannelMode,
} from '../types/sahaaya';

const PROFILE_STORAGE_KEY = 'sahaaya_profile_demo_v2';

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  contacts: [],
  healthNote: '',
};

function formatDemoTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function createInitialSimulation(): EmergencySimulationState {
  return {
    callState: 'idle',
    customLabel: null,
    mode: null,
    networkMode: 'online',
    offlineVoiceAttempted: false,
    offlineSmsAttempted: false,
    savedLocallyAt: null,
    lastKnownLandmark: 'Near Jubilee Hills Checkpost, Hyderabad (Demo)',
    lastKnownAt: formatDemoTime(),
    wearableChannel: 'none',
  };
}

function loadProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      healthNote: typeof parsed.healthNote === 'string' ? parsed.healthNote : '',
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function useSahaayaApp() {
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [screen, setScreen] = useState<ScreenId>('home');
  const [history, setHistory] = useState<Array<{ screen: ScreenId; step?: GuidanceStepId }>>([]);
  const [currentStep, setCurrentStep] = useState<GuidanceStepId>('heart_signs');
  const [bystanderTopic, setBystanderTopic] = useState<BystanderTopic | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [voiceReadoutEnabled, setVoiceReadoutEnabled] = useState(false);
  const [simulation, setSimulation] = useState<EmergencySimulationState>(createInitialSimulation);

  const timersRef = useRef<number[]>([]);
  const simulationRef = useRef(simulation);
  simulationRef.current = simulation;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // localStorage may be blocked in restricted browser contexts
    }
  }, [profile]);

  const navigate = useCallback(
    (nextScreen: ScreenId, nextStep?: GuidanceStepId) => {
      setHistory((prev) => [...prev, { screen, step: currentStep }]);
      setScreen(nextScreen);
      if (nextStep) {
        setCurrentStep(nextStep);
      }
    },
    [currentStep, screen],
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen('home');
        return [];
      }
      const last = prev[prev.length - 1];
      setScreen(last.screen);
      if (last.step) {
        setCurrentStep(last.step);
      }
      return prev.slice(0, -1);
    });
  }, []);

  const scheduleOnlineSequence = useCallback(
    (initialCustomLabel: string | null = null, nextMode?: 'self' | 'bystander') => {
      clearTimers();

      const scheduleStep = (delayMs: number, nextState: Exclude<EmergencyCallState, 'idle'>) => {
        const id = window.setTimeout(() => {
          setSimulation((prev) => {
            if (prev.callState === 'idle' || prev.networkMode !== 'online') return prev;
            return {
              ...prev,
              callState: nextState,
              customLabel: null,
            };
          });
        }, delayMs);
        timersRef.current.push(id);
      };

      setSimulation((prev) => ({
        ...prev,
        mode: nextMode ?? prev.mode,
        callState: 'dialing',
        customLabel: initialCustomLabel,
        offlineVoiceAttempted: false,
        offlineSmsAttempted: false,
        savedLocallyAt: null,
      }));

      scheduleStep(1000, 'connected_demo');
      scheduleStep(2000, 'location_shared_demo');
      scheduleStep(3000, 'responder_assigned_demo');
      scheduleStep(4000, 'responder_en_route_demo');
    },
    [clearTimers],
  );

  const startCallSimulation = useCallback(
    (mode: 'self' | 'bystander') => {
      const current = simulationRef.current;
      if (current.callState !== 'idle') {
        return;
      }

      if (current.networkMode === 'online') {
        scheduleOnlineSequence(null, mode);
        return;
      }

      setSimulation((prev) => ({
        ...prev,
        mode,
        callState: 'dialing',
        customLabel: null,
        savedLocallyAt: formatDemoTime(),
      }));
    },
    [scheduleOnlineSequence],
  );

  const setNetworkMode = useCallback(
    (nextMode: NetworkDemoMode) => {
      if (nextMode !== 'online') {
        clearTimers();
        setSimulation((prev) => ({
          ...prev,
          networkMode: nextMode,
          customLabel: null,
          savedLocallyAt:
            prev.callState !== 'idle' ? (prev.savedLocallyAt ?? formatDemoTime()) : null,
        }));
        return;
      }

      const shouldResumeCall =
        simulationRef.current.callState !== 'idle' &&
        simulationRef.current.callState !== 'responder_en_route_demo';

      setSimulation((prev) => ({
        ...prev,
        networkMode: 'online',
      }));

      if (shouldResumeCall) {
        scheduleOnlineSequence(null);
      }
    },
    [clearTimers, scheduleOnlineSequence],
  );

  const triggerOfflineVoiceDemo = useCallback(() => {
    setSimulation((prev) => {
      if (prev.networkMode !== 'cellular_only') return prev;
      return {
        ...prev,
        callState: 'connected_demo',
        offlineVoiceAttempted: true,
        customLabel: 'Cellular 112 · Demo',
      };
    });
  }, []);

  const triggerOfflineSmsDemo = useCallback(() => {
    setSimulation((prev) => {
      if (prev.networkMode !== 'cellular_only') return prev;
      return {
        ...prev,
        offlineSmsAttempted: true,
      };
    });
  }, []);

  const retryConnection = useCallback(() => {
    setSimulation((prev) => {
      if (prev.networkMode === 'online') return prev;
      return {
        ...prev,
        savedLocallyAt: formatDemoTime(),
      };
    });
    if (simulationRef.current.networkMode === 'online') {
      scheduleOnlineSequence(null);
    }
  }, [scheduleOnlineSequence]);

  const activateWearableDemo = useCallback(
    (channel: Exclude<WearableChannelMode, 'none'>) => {
      if (channel === 'bluetooth_only') {
        setSimulation((prev) => ({
          ...prev,
          wearableChannel: 'bluetooth_only',
          savedLocallyAt: prev.networkMode === 'online' ? prev.savedLocallyAt : formatDemoTime(),
        }));
        return;
      }

      setSimulation((prev) => ({
        ...prev,
        wearableChannel: channel,
        networkMode: 'online',
        mode: prev.mode ?? 'self',
      }));
      scheduleOnlineSequence(
        channel === 'cellular_watch' ? 'Watch calling 112 · Demo' : 'IoT button 112 · Demo',
      );
    },
    [scheduleOnlineSequence],
  );

  const restartSimulation = useCallback(() => {
    clearTimers();
    setSimulation(createInitialSimulation());
    setBystanderTopic(null);
    setHistory([]);
    setScreen('home');
  }, [clearTimers]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const addContact = useCallback((name: string, phone: string) => {
    const n = name.trim();
    const p = phone.trim();
    if (!n || !p) return;
    setProfile((prev) => ({
      ...prev,
      contacts: [...prev.contacts, { id: `cnt-${Date.now()}`, name: n, phone: p }],
    }));
  }, []);

  const removeContact = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((c) => c.id !== id),
    }));
  }, []);

  return {
    profile,
    updateProfile,
    addContact,
    removeContact,
    screen,
    currentStep,
    setCurrentStep,
    bystanderTopic,
    setBystanderTopic,
    canGoBack: history.length > 0 && screen !== 'home',
    navigate,
    goBack,
    language,
    setLanguage,
    voiceReadoutEnabled,
    setVoiceReadoutEnabled,
    simulation,
    startCallSimulation,
    setNetworkMode,
    triggerOfflineVoiceDemo,
    triggerOfflineSmsDemo,
    retryConnection,
    activateWearableDemo,
    restartSimulation,
  };
}
