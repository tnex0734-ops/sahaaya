import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppShell } from '@/components/AppShell';
import { CallHelpScreen } from '@/components/CallHelpScreen';
import { DesktopPhoneStage } from '@/components/DesktopPhoneStage';
import { EmergencySituationSelector } from '@/components/EmergencySituationSelector';
import { EmergencyStatusCapsule } from '@/components/EmergencyStatusCapsule';
import { GuidedInstructionCard } from '@/components/GuidedInstructionCard';
import { HomeSOS } from '@/components/HomeSOS';
import { NetworkDemoControls } from '@/components/NetworkDemoControls';
import { NetworkFallbackPanel } from '@/components/NetworkFallbackPanel';
import { OfflineHelperPlacard } from '@/components/OfflineHelperPlacard';
import { PrimaryBottomActions } from '@/components/PrimaryBottomActions';
import { ProfileScreen } from '@/components/ProfileScreen';
import { SelfSOS } from '@/components/SelfSOS';
import { WearableConnectionStatus } from '@/components/WearableConnectionStatus';
import { UI_COPY } from '@/data/copy';
import { GUIDANCE_STEPS, type GuidanceOption } from '@/data/scenarios';
import { useSahaayaApp } from '@/hooks/useSahaayaApp';
import { speakAloud, stopSpeaking } from '@/utils/voice';

export function App() {
  const app = useSahaayaApp();
  const copy = UI_COPY[app.language];
  const [setupOpen, setSetupOpen] = useState(false);

  const spokenSummary = useMemo(() => {
    switch (app.screen) {
      case 'home':
        return `${copy.home.heading}. ${copy.home.sendSos}. ${copy.home.helpSomeone}.`;
      case 'self_sos':
        return `${copy.selfSos.heading}. ${copy.selfSos.instruction}`;
      case 'bystander_select':
        return `${copy.bystander.selectHeading}. ${copy.bystander.heartOption}. ${copy.bystander.roadOption}. ${copy.bystander.unsureOption}.`;
      case 'bystander_call':
        return `${copy.bystander.callHeading}.`;
      case 'guidance': {
        const s = GUIDANCE_STEPS[app.currentStep];
        return `${s.heading} ${s.instruction ?? ''} ${(s.bullets ?? []).join(' ')}`.trim();
      }
      case 'offline_helper':
        return `Please call 112 now. Location: ${app.simulation.lastKnownLandmark}.`;
      case 'wearable_demo':
        return 'Wearable and IoT emergency options.';
      case 'profile':
        return copy.profile.heading;
    }
  }, [app.currentStep, app.screen, app.simulation.lastKnownLandmark, copy]);

  useEffect(() => {
    if (app.voiceReadoutEnabled) {
      speakAloud(spokenSummary, app.language);
    }
    return () => stopSpeaking();
  }, [app.language, app.voiceReadoutEnabled, spokenSummary]);

  const handleToggleVoiceReadout = useCallback(() => {
    app.setVoiceReadoutEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
      } else {
        speakAloud(spokenSummary, app.language);
      }
      return next;
    });
  }, [app, spokenSummary]);

  const handleSendSos = useCallback(() => {
    app.startCallSimulation('self');
    app.navigate('self_sos');
  }, [app]);

  const handleSelectHeart = useCallback(() => {
    app.setBystanderTopic('heart');
    app.navigate('bystander_call');
  }, [app]);

  const handleSelectRoad = useCallback(() => {
    app.setBystanderTopic('road');
    app.navigate('bystander_call');
  }, [app]);

  const handleSelectUnsure = useCallback(() => {
    app.setBystanderTopic('unsure');
    app.navigate('bystander_call');
  }, [app]);

  const handleCallNext = useCallback(() => {
    if (app.bystanderTopic === 'road') {
      app.navigate('guidance', 'road_safe');
    } else if (app.bystanderTopic === 'unsure') {
      app.navigate('guidance', 'unsure_safe');
    } else {
      app.navigate('guidance', 'heart_signs');
    }
  }, [app]);

  const handleGuidanceOption = useCallback(
    (option: GuidanceOption) => {
      app.navigate('guidance', option.nextStep);
    },
    [app],
  );

  const renderOfflineRecovery = (includeCachedGuideButton: boolean) => (
    <NetworkFallbackPanel
      simulation={app.simulation}
      onOfflineVoiceDemo={app.triggerOfflineVoiceDemo}
      onOfflineSmsDemo={app.triggerOfflineSmsDemo}
      onRetryConnection={app.retryConnection}
      onOpenHelperPlacard={() => app.navigate('offline_helper')}
      onOpenWearable={() => app.navigate('wearable_demo')}
      onOpenCachedGuidance={
        includeCachedGuideButton ? () => app.navigate('bystander_select') : undefined
      }
    />
  );

  const bottomConfig = useMemo(() => {
    if (app.screen === 'home') {
      return { showBack: false, showNext: false };
    }
    if (app.screen === 'bystander_call') {
      return {
        showBack: true,
        showNext: true,
        nextLabel: copy.nav.next,
        nextPrimary: app.simulation.callState !== 'idle',
        onNext: handleCallNext,
      };
    }
    if (app.screen === 'offline_helper') {
      return {
        showBack: true,
        showNext: true,
        nextLabel: 'First aid',
        nextPrimary: false,
        onNext: () => app.navigate('bystander_select'),
      };
    }
    if (app.screen === 'guidance') {
      const step = GUIDANCE_STEPS[app.currentStep];
      if (step.nextStep) {
        return {
          showBack: true,
          showNext: true,
          nextLabel: step.nextLabel ?? copy.nav.next,
          nextPrimary: true,
          onNext: () => app.navigate('guidance', step.nextStep),
        };
      }
    }
    return {
      showBack: app.canGoBack,
      showNext: false,
    };
  }, [app, copy.nav.next, handleCallNext]);

  return (
    <MotionConfig reducedMotion="user">
      <DesktopPhoneStage>
        <AppShell
          copy={copy}
          language={app.language}
          onLanguageChange={app.setLanguage}
          voiceReadoutEnabled={app.voiceReadoutEnabled}
          onToggleVoiceReadout={handleToggleVoiceReadout}
          onOpenSetup={() => setSetupOpen(true)}
          onGoHome={() => app.navigate('home')}
          statusCapsule={<EmergencyStatusCapsule simulation={app.simulation} />}
          bottomActions={
            <PrimaryBottomActions
              backLabel={copy.nav.back}
              nextLabel={bottomConfig.nextLabel}
              showBack={bottomConfig.showBack}
              showNext={bottomConfig.showNext}
              nextPrimary={bottomConfig.nextPrimary}
              onBack={app.goBack}
              onNext={bottomConfig.onNext}
            />
          }
          overlay={
            <NetworkDemoControls
              open={setupOpen}
              onOpenChange={setSetupOpen}
              copy={copy}
              networkMode={app.simulation.networkMode}
              isSimulationActive={app.simulation.callState !== 'idle'}
              onSelectNetworkMode={app.setNetworkMode}
              onOpenProfile={() => {
                setSetupOpen(false);
                app.navigate('profile');
              }}
              onOpenWearable={() => {
                setSetupOpen(false);
                app.navigate('wearable_demo');
              }}
              onRestartSimulation={() => {
                setSetupOpen(false);
                app.restartSimulation();
              }}
            />
          }
        >
          {app.screen === 'home' && (
            <HomeSOS
              copy={copy}
              onSendSos={handleSendSos}
              onHelpSomeone={() => app.navigate('bystander_select')}
            />
          )}

          {app.screen === 'self_sos' && (
            <SelfSOS
              copy={copy}
              profile={app.profile}
              simulation={app.simulation}
              onDial112={() => app.startCallSimulation('self')}
              offlinePanel={renderOfflineRecovery(true)}
            />
          )}

          {app.screen === 'bystander_select' && (
            <EmergencySituationSelector
              copy={copy}
              onSelectHeart={handleSelectHeart}
              onSelectRoad={handleSelectRoad}
              onSelectUnsure={handleSelectUnsure}
            />
          )}

          {app.screen === 'bystander_call' && (
            <CallHelpScreen
              copy={copy}
              topic={app.bystanderTopic}
              simulation={app.simulation}
              onDial112={() => app.startCallSimulation('bystander')}
              offlinePanel={renderOfflineRecovery(false)}
            />
          )}

          {app.screen === 'guidance' && (
            <GuidedInstructionCard stepId={app.currentStep} onSelectOption={handleGuidanceOption} />
          )}

          {app.screen === 'offline_helper' && (
            <OfflineHelperPlacard
              simulation={app.simulation}
              profile={app.profile}
              onOpenWearable={() => app.navigate('wearable_demo')}
            />
          )}

          {app.screen === 'wearable_demo' && (
            <WearableConnectionStatus
              simulation={app.simulation}
              onActivateWearable={app.activateWearableDemo}
            />
          )}

          {app.screen === 'profile' && (
            <ProfileScreen
              copy={copy}
              profile={app.profile}
              onUpdateProfile={app.updateProfile}
              onAddContact={app.addContact}
              onRemoveContact={app.removeContact}
            />
          )}
        </AppShell>
      </DesktopPhoneStage>
    </MotionConfig>
  );
}

export default App;
