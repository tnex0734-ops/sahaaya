import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { SharedIncidentContext } from '@/context/sharedIncidentContext';
import { formatDemoTime, isValidPhoneNumber } from '@/lib/incidentHelpers';
import type {
  BystanderTopic,
  ConnectivityMode,
  ContactNotificationStatus,
  DevicePreviewMode,
  GuidanceStepId,
  Language,
  PhoneConnectivity,
  ScreenId,
  SharedIncidentState,
  UserProfile,
  WatchConnectivity,
} from '@/types/sahaaya';

const PROFILE_STORAGE_KEY = 'sahaaya_profile_demo_v3';

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  contacts: [],
  conditions: '',
  allergies: '',
  healthNote: '',
  onboardingCompleted: false,
};

function deriveActiveConnectivity(
  devicePreview: DevicePreviewMode,
  phone: PhoneConnectivity,
  watch: WatchConnectivity,
): ConnectivityMode {
  if (devicePreview === 'watch') {
    return watch;
  }
  return phone;
}

function createInitialIncidentState(
  phoneConnectivity: PhoneConnectivity = 'internet_available',
  watchConnectivity: WatchConnectivity = 'phone_relay',
  devicePreview: DevicePreviewMode = 'phone',
): SharedIncidentState {
  return {
    incidentStatus: 'idle',
    locationSharedDemo: false,
    locationSharedAt: null,
    contactStatus: 'idle',
    contactRecords: [],
    phoneConnectivity,
    watchConnectivity,
    activeConnectivity: deriveActiveConnectivity(
      devicePreview,
      phoneConnectivity,
      watchConnectivity,
    ),
    sourceDevice: null,
    mode: null,
    offlineVoiceAttempted: false,
    offlineSmsAttempted: false,
    savedLocallyAt: null,
    lastKnownLandmark: 'Near Jubilee Hills Checkpost, Hyderabad (Demo)',
    lastKnownAt: formatDemoTime(),
    watchBatteryPercent: 86,
    watchHoldActive: false,
    watchCountdownSeconds: null,
    fallDetectedDemo: false,
    fallCountdownSeconds: null,
    lastErrorReason: null,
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
      conditions: typeof parsed.conditions === 'string' ? parsed.conditions : '',
      allergies: typeof parsed.allergies === 'string' ? parsed.allergies : '',
      healthNote: typeof parsed.healthNote === 'string' ? parsed.healthNote : '',
      onboardingCompleted: Boolean(parsed.onboardingCompleted),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function SharedIncidentProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [screen, setScreen] = useState<ScreenId>(() =>
    profile.onboardingCompleted ? 'home' : 'onboarding',
  );
  const [history, setHistory] = useState<Array<{ screen: ScreenId; step?: GuidanceStepId }>>([]);
  const [currentStep, setCurrentStep] = useState<GuidanceStepId>('heart_signs');
  const [bystanderTopic, setBystanderTopic] = useState<BystanderTopic | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [voiceReadoutEnabled, setVoiceReadoutEnabled] = useState(false);
  const [devicePreview, setDevicePreviewState] = useState<DevicePreviewMode>('phone');
  const [incident, setIncident] = useState<SharedIncidentState>(() => createInitialIncidentState());

  const timersRef = useRef<number[]>([]);
  const incidentRef = useRef(incident);
  incidentRef.current = incident;
  const profileRef = useRef(profile);
  profileRef.current = profile;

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
      // Storage may be restricted in private tabs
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

  const setDevicePreview = useCallback((mode: DevicePreviewMode) => {
    setDevicePreviewState(mode);
    setIncident((prev) => ({
      ...prev,
      activeConnectivity: deriveActiveConnectivity(
        mode,
        prev.phoneConnectivity,
        prev.watchConnectivity,
      ),
    }));
  }, []);

  const scheduleContactSequence = useCallback(() => {
    const contacts = profileRef.current.contacts;
    if (contacts.length === 0) return;

    const updateAllContacts = (
      status: ContactNotificationStatus,
      patchFields: Partial<{ deliveredAt: string; acknowledgedAt: string }>,
    ) => {
      const now = formatDemoTime();
      setIncident((prev) => {
        if (prev.incidentStatus === 'idle' || prev.contactStatus === 'failed') return prev;
        return {
          ...prev,
          contactStatus: status,
          contactRecords: prev.contactRecords.map((rec, idx) => {
            if (status === 'acknowledged_demo' && idx > 0) {
              return rec;
            }
            return {
              ...rec,
              status,
              updatedAt: now,
              deliveredAt: patchFields.deliveredAt ?? rec.deliveredAt,
              acknowledgedAt: patchFields.acknowledgedAt ?? rec.acknowledgedAt,
            };
          }),
        };
      });
    };

    timersRef.current.push(
      window.setTimeout(() => updateAllContacts('sent_demo', {}), 900),
      window.setTimeout(
        () => updateAllContacts('delivered_demo', { deliveredAt: formatDemoTime() }),
        2100,
      ),
      window.setTimeout(
        () => updateAllContacts('acknowledged_demo', { acknowledgedAt: formatDemoTime() }),
        3600,
      ),
    );
  }, []);

  const startOnlineSimulation = useCallback(
    (mode: 'self' | 'bystander', source: 'phone' | 'watch') => {
      clearTimers();

      const now = formatDemoTime();
      const contacts = profileRef.current.contacts;

      setIncident((prev) => ({
        ...prev,
        incidentStatus: 'calling',
        locationSharedDemo: false,
        locationSharedAt: null,
        contactStatus: contacts.length > 0 ? 'sending' : 'idle',
        contactRecords: contacts.map((c) => ({
          contactId: c.id,
          name: c.name,
          phone: c.phone,
          status: 'sending',
          updatedAt: now,
          deliveredAt: null,
          acknowledgedAt: null,
        })),
        sourceDevice: source,
        mode,
        offlineVoiceAttempted: false,
        offlineSmsAttempted: false,
        savedLocallyAt: null,
        watchHoldActive: false,
        watchCountdownSeconds: null,
        fallDetectedDemo: false,
        fallCountdownSeconds: null,
        lastErrorReason: null,
      }));

      timersRef.current.push(
        window.setTimeout(() => {
          setIncident((prev) =>
            prev.incidentStatus === 'calling'
              ? { ...prev, incidentStatus: 'connected_demo' }
              : prev,
          );
        }, 900),
        window.setTimeout(() => {
          setIncident((prev) =>
            prev.incidentStatus !== 'idle' && prev.incidentStatus !== 'resolved'
              ? { ...prev, incidentStatus: 'request_received_demo' }
              : prev,
          );
        }, 1800),
        window.setTimeout(() => {
          setIncident((prev) =>
            prev.incidentStatus !== 'idle' && prev.incidentStatus !== 'resolved'
              ? { ...prev, locationSharedDemo: true, locationSharedAt: formatDemoTime() }
              : prev,
          );
        }, 2700),
        window.setTimeout(() => {
          setIncident((prev) =>
            prev.incidentStatus !== 'idle' && prev.incidentStatus !== 'resolved'
              ? { ...prev, incidentStatus: 'responder_assigned_demo' }
              : prev,
          );
        }, 3600),
        window.setTimeout(() => {
          setIncident((prev) =>
            prev.incidentStatus !== 'idle' && prev.incidentStatus !== 'resolved'
              ? { ...prev, incidentStatus: 'responder_en_route_demo' }
              : prev,
          );
        }, 4500),
      );

      scheduleContactSequence();
    },
    [clearTimers, scheduleContactSequence],
  );

  const startEmergency = useCallback(
    (mode: 'self' | 'bystander', source: 'phone' | 'watch' = 'phone') => {
      const curr = incidentRef.current;
      // Prevent duplicate emergency creation if already dialing/connected/active
      if (curr.incidentStatus !== 'idle' && curr.incidentStatus !== 'created') {
        return;
      }

      const canTransmitOnline =
        source === 'watch'
          ? curr.watchConnectivity === 'independent_lte' ||
            (curr.watchConnectivity === 'phone_relay' &&
              curr.phoneConnectivity === 'internet_available')
          : curr.phoneConnectivity === 'internet_available';

      if (canTransmitOnline) {
        startOnlineSimulation(mode, source);
        return;
      }

      const now = formatDemoTime();
      const isBluetoothPhoneOffline =
        source === 'watch' &&
        curr.watchConnectivity === 'phone_relay' &&
        curr.phoneConnectivity === 'offline';

      const contacts = profileRef.current.contacts;
      const errorReason = isBluetoothPhoneOffline
        ? 'Bluetooth relay requires an online phone gateway.'
        : curr.phoneConnectivity === 'cellular_available'
          ? 'Internet unavailable. Cellular voice/SMS fallback only.'
          : 'No cellular or data connection.';

      setIncident((prev) => ({
        ...prev,
        incidentStatus: 'created',
        locationSharedDemo: false,
        locationSharedAt: null,
        contactStatus: contacts.length > 0 ? 'failed' : 'idle',
        contactRecords: contacts.map((c) => ({
          contactId: c.id,
          name: c.name,
          phone: c.phone,
          status: 'failed',
          updatedAt: now,
          deliveredAt: null,
          acknowledgedAt: null,
        })),
        sourceDevice: source,
        mode,
        savedLocallyAt: now,
        watchHoldActive: false,
        watchCountdownSeconds: null,
        fallDetectedDemo: false,
        fallCountdownSeconds: null,
        lastErrorReason: errorReason,
      }));
    },
    [startOnlineSimulation],
  );

  const setPhoneConnectivity = useCallback(
    (nextMode: PhoneConnectivity) => {
      if (nextMode !== 'internet_available') {
        clearTimers();
      }
      const curr = incidentRef.current;
      const shouldRecover =
        nextMode === 'internet_available' &&
        curr.incidentStatus === 'created' &&
        (curr.sourceDevice === 'phone' ||
          (curr.sourceDevice === 'watch' && curr.watchConnectivity === 'phone_relay'));

      setIncident((prev) => ({
        ...prev,
        phoneConnectivity: nextMode,
        activeConnectivity: deriveActiveConnectivity(
          devicePreview,
          nextMode,
          prev.watchConnectivity,
        ),
        savedLocallyAt:
          nextMode === 'internet_available'
            ? prev.savedLocallyAt
            : (prev.savedLocallyAt ?? formatDemoTime()),
        contactStatus:
          nextMode === 'offline' && prev.contactRecords.length > 0 ? 'failed' : prev.contactStatus,
      }));

      if (shouldRecover) {
        startOnlineSimulation(curr.mode ?? 'self', curr.sourceDevice ?? 'phone');
      }
    },
    [clearTimers, devicePreview, startOnlineSimulation],
  );

  const setWatchConnectivity = useCallback(
    (nextWatch: WatchConnectivity) => {
      const curr = incidentRef.current;
      const shouldRecover =
        curr.incidentStatus === 'created' &&
        curr.sourceDevice === 'watch' &&
        (nextWatch === 'independent_lte' ||
          (nextWatch === 'phone_relay' && curr.phoneConnectivity === 'internet_available'));

      setIncident((prev) => ({
        ...prev,
        watchConnectivity: nextWatch,
        activeConnectivity: deriveActiveConnectivity(
          devicePreview,
          prev.phoneConnectivity,
          nextWatch,
        ),
      }));

      if (shouldRecover) {
        startOnlineSimulation(curr.mode ?? 'self', 'watch');
      }
    },
    [devicePreview, startOnlineSimulation],
  );

  const triggerCellularVoiceDemo = useCallback(() => {
    setIncident((prev) => {
      if (prev.phoneConnectivity !== 'cellular_available') return prev;
      return {
        ...prev,
        incidentStatus: 'connected_demo',
        offlineVoiceAttempted: true,
        lastErrorReason: null,
      };
    });
  }, []);

  const triggerCellularSmsDemo = useCallback(() => {
    const now = formatDemoTime();
    setIncident((prev) => {
      if (prev.phoneConnectivity !== 'cellular_available') return prev;
      return {
        ...prev,
        offlineSmsAttempted: true,
        contactStatus: prev.contactRecords.length > 0 ? 'sent_demo' : 'idle',
        contactRecords: prev.contactRecords.map((r) => ({
          ...r,
          status: 'sent_demo',
          updatedAt: now,
        })),
      };
    });
  }, []);

  const retryConnectivity = useCallback(() => {
    const curr = incidentRef.current;
    if (curr.phoneConnectivity === 'internet_available') {
      startOnlineSimulation(curr.mode ?? 'self', curr.sourceDevice ?? 'phone');
      return;
    }
    setIncident((prev) => ({
      ...prev,
      savedLocallyAt: formatDemoTime(),
    }));
  }, [startOnlineSimulation]);

  const cancelWatchSos = useCallback(() => {
    setIncident((prev) => ({
      ...prev,
      watchHoldActive: false,
      watchCountdownSeconds: null,
    }));
  }, []);

  const triggerWatchSosCountdown = useCallback(() => {
    const curr = incidentRef.current;
    if (curr.watchCountdownSeconds !== null || curr.incidentStatus !== 'idle') return;
    setIncident((prev) => ({
      ...prev,
      watchHoldActive: true,
      watchCountdownSeconds: 3,
      fallDetectedDemo: false,
      fallCountdownSeconds: null,
    }));
  }, []);

  const respondFallOkay = useCallback(() => {
    setIncident((prev) => ({
      ...prev,
      fallDetectedDemo: false,
      fallCountdownSeconds: null,
    }));
  }, []);

  const respondFallHelp = useCallback(() => {
    setIncident((prev) => ({
      ...prev,
      fallDetectedDemo: false,
      fallCountdownSeconds: null,
    }));
    startEmergency('self', 'watch');
  }, [startEmergency]);

  const triggerFallDetectionDemo = useCallback(() => {
    if (incidentRef.current.fallDetectedDemo) return;
    setIncident((prev) => ({
      ...prev,
      fallDetectedDemo: true,
      fallCountdownSeconds: 5,
    }));
  }, []);

  useEffect(() => {
    if (incident.watchCountdownSeconds === null) return;
    if (incident.watchCountdownSeconds <= 0) {
      startEmergency('self', 'watch');
      setIncident((prev) => ({
        ...prev,
        watchHoldActive: false,
        watchCountdownSeconds: null,
      }));
      return;
    }
    const id = window.setTimeout(() => {
      setIncident((prev) =>
        prev.watchCountdownSeconds === null
          ? prev
          : { ...prev, watchCountdownSeconds: prev.watchCountdownSeconds - 1 },
      );
    }, 1000);
    return () => window.clearTimeout(id);
  }, [incident.watchCountdownSeconds, startEmergency]);

  useEffect(() => {
    if (!incident.fallDetectedDemo || incident.fallCountdownSeconds === null) return;
    if (incident.fallCountdownSeconds <= 0) {
      startEmergency('self', 'watch');
      setIncident((prev) => ({
        ...prev,
        fallDetectedDemo: false,
        fallCountdownSeconds: null,
      }));
      return;
    }
    const id = window.setTimeout(() => {
      setIncident((prev) =>
        !prev.fallDetectedDemo || prev.fallCountdownSeconds === null
          ? prev
          : { ...prev, fallCountdownSeconds: prev.fallCountdownSeconds - 1 },
      );
    }, 1000);
    return () => window.clearTimeout(id);
  }, [incident.fallDetectedDemo, incident.fallCountdownSeconds, startEmergency]);

  const markIncidentResolved = useCallback(() => {
    clearTimers();
    setIncident((prev) => ({
      ...prev,
      watchHoldActive: false,
      watchCountdownSeconds: null,
      fallDetectedDemo: false,
      fallCountdownSeconds: null,
      incidentStatus: 'resolved',
    }));
  }, [clearTimers]);

  const resetDemo = useCallback(() => {
    clearTimers();
    setIncident((prev) =>
      createInitialIncidentState(prev.phoneConnectivity, prev.watchConnectivity, devicePreview),
    );
    setBystanderTopic(null);
    setHistory([]);
    setScreen('home');
  }, [clearTimers, devicePreview]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const addContact = useCallback((name: string, phone: string): boolean => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || !isValidPhoneNumber(cleanPhone)) return false;
    setProfile((prev) => ({
      ...prev,
      contacts: [
        ...prev.contacts,
        {
          id: `cnt-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
          name: cleanName,
          phone: cleanPhone,
        },
      ],
    }));
    return true;
  }, []);

  const removeContact = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((c) => c.id !== id),
    }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setProfile((prev) => ({ ...prev, onboardingCompleted: true }));
    setHistory([]);
    setScreen('home');
  }, []);

  return (
    <SharedIncidentContext.Provider
      value={{
        profile,
        updateProfile,
        addContact,
        removeContact,
        completeOnboarding,
        screen,
        currentStep,
        bystanderTopic,
        setBystanderTopic,
        canGoBack: history.length > 0 && screen !== 'home' && screen !== 'onboarding',
        navigate,
        goBack,
        language,
        setLanguage,
        voiceReadoutEnabled,
        setVoiceReadoutEnabled,
        devicePreview,
        setDevicePreview,
        incident,
        startEmergency,
        setPhoneConnectivity,
        setWatchConnectivity,
        triggerCellularVoiceDemo,
        triggerCellularSmsDemo,
        retryConnectivity,
        triggerWatchSosCountdown,
        cancelWatchSos,
        triggerFallDetectionDemo,
        respondFallOkay,
        respondFallHelp,
        markIncidentResolved,
        resetDemo,
      }}
    >
      {children}
    </SharedIncidentContext.Provider>
  );
}
