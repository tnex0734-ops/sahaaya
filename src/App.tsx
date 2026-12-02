import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppShell } from '@/components/AppShell';
import { BystanderScenarioSelector } from '@/components/BystanderScenarioSelector';
import { CallHelpScreen } from '@/components/CallHelpScreen';
import { ContactStatusSheet } from '@/components/ContactStatusSheet';
import { DesktopPhoneStage } from '@/components/DesktopPhoneStage';
import { EmergencyActionSelector } from '@/components/EmergencyActionSelector';
import { EmergencyContactIndicator } from '@/components/EmergencyContactIndicator';
import { EmergencyStatusCapsule } from '@/components/EmergencyStatusCapsule';
import { GuidedFirstAidStep } from '@/components/GuidedFirstAidStep';
import { NetworkDemoControls } from '@/components/NetworkDemoControls';
import { NetworkFallbackPanel } from '@/components/NetworkFallbackPanel';
import { OfflineHelperPlacard } from '@/components/OfflineHelperPlacard';
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { PersistentBottomActions } from '@/components/PersistentBottomActions';
import { ProfileScreen } from '@/components/ProfileScreen';
import { SelfSOS } from '@/components/SelfSOS';
import { WearableDeviceFrame } from '@/components/WearableDeviceFrame';
import { SharedIncidentProvider } from '@/context/SharedIncidentProvider';
import { useSharedIncident } from '@/context/sharedIncidentContext';
import { UI_COPY } from '@/data/copy';
import { getGuidanceStep, type GuidanceOption } from '@/data/scenarios';
import { speakAloud, stopSpeaking } from '@/utils/voice';

function SahaayaWorkspace() {
  const ctx = useSharedIncident();
  const copy = UI_COPY[ctx.language];
  const [setupOpen, setSetupOpen] = useState(false);
  const [contactSheetOpen, setContactSheetOpen] = useState(false);

  const spokenSummary = useMemo(() => {
    switch (ctx.screen) {
      case 'onboarding':
        return 'Sahaaya emergency setup. You can skip setup or send SOS immediately.';
      case 'home':
        return `${copy.home.heading}. ${copy.home.sendSos}. ${copy.home.helpSomeone}.`;
      case 'self_sos':
        return `${copy.selfSos.heading}. ${copy.selfSos.instruction}`;
      case 'bystander_select':
        return `${copy.bystander.selectHeading}. ${copy.bystander.heartOption}. ${copy.bystander.roadOption}. ${copy.bystander.unsureOption}.`;
      case 'bystander_call':
        return `${copy.bystander.callHeading}.`;
      case 'guidance': {
        const s = getGuidanceStep(ctx.currentStep, ctx.language);
        return `${s.heading} ${s.instruction ?? ''} ${(s.metrics ?? []).join(' ')}`.trim();
      }
      case 'offline_helper':
        return `Please call 112 now. Location: ${ctx.incident.lastKnownLandmark}.`;
      case 'profile':
        return copy.profile.heading;
    }
  }, [ctx.currentStep, ctx.incident.lastKnownLandmark, ctx.language, ctx.screen, copy]);

  useEffect(() => {
    if (ctx.voiceReadoutEnabled) {
      speakAloud(spokenSummary, ctx.language);
    }
    return () => stopSpeaking();
  }, [ctx.language, ctx.voiceReadoutEnabled, spokenSummary]);

  const handleToggleVoiceReadout = useCallback(() => {
    ctx.setVoiceReadoutEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
      } else {
        speakAloud(spokenSummary, ctx.language);
      }
      return next;
    });
  }, [ctx, spokenSummary]);

  const handleSendSos = useCallback(() => {
    ctx.startEmergency('self', 'phone');
    ctx.navigate('self_sos');
  }, [ctx]);

  const handleSelectHeart = useCallback(() => {
    ctx.setBystanderTopic('heart');
    ctx.navigate('bystander_call');
  }, [ctx]);

  const handleSelectRoad = useCallback(() => {
    ctx.setBystanderTopic('road');
    ctx.navigate('bystander_call');
  }, [ctx]);

  const handleSelectUnsure = useCallback(() => {
    ctx.setBystanderTopic('unsure');
    ctx.navigate('bystander_call');
  }, [ctx]);

  const handleCallNext = useCallback(() => {
    if (ctx.bystanderTopic === 'road') {
      ctx.navigate('guidance', 'road_safe');
    } else if (ctx.bystanderTopic === 'unsure') {
      ctx.navigate('guidance', 'unsure_safe');
    } else {
      ctx.navigate('guidance', 'heart_signs');
    }
  }, [ctx]);

  const handleGuidanceOption = useCallback(
    (option: GuidanceOption) => {
      ctx.navigate('guidance', option.nextStep);
    },
    [ctx],
  );

  const renderOfflineRecovery = (includeCachedGuideButton: boolean) => (
    <NetworkFallbackPanel
      incident={ctx.incident}
      onCellularVoiceDemo={ctx.triggerCellularVoiceDemo}
      onCellularSmsDemo={ctx.triggerCellularSmsDemo}
      onRetryConnection={ctx.retryConnectivity}
      onOpenHelperPlacard={() => ctx.navigate('offline_helper')}
      onOpenWatch={() => ctx.setDevicePreview('watch')}
      onOpenCachedGuidance={
        includeCachedGuideButton ? () => ctx.navigate('bystander_select') : undefined
      }
    />
  );

  const bottomConfig = useMemo(() => {
    if (ctx.screen === 'home' || ctx.screen === 'onboarding') {
      return { showBack: false, showNext: false };
    }
    if (ctx.screen === 'bystander_call') {
      return {
        showBack: true,
        showNext: true,
        nextLabel: copy.nav.next,
        nextPrimary: ctx.incident.incidentStatus !== 'idle',
        onNext: handleCallNext,
      };
    }
    if (ctx.screen === 'offline_helper') {
      return {
        showBack: true,
        showNext: true,
        nextLabel: 'First aid',
        nextPrimary: false,
        onNext: () => ctx.navigate('bystander_select'),
      };
    }
    if (ctx.screen === 'guidance') {
      const step = getGuidanceStep(ctx.currentStep, ctx.language);
      if (step.nextStep) {
        return {
          showBack: true,
          showNext: true,
          nextLabel: step.nextLabel ?? copy.nav.next,
          nextPrimary: true,
          onNext: () => ctx.navigate('guidance', step.nextStep),
        };
      }
    }
    return {
      showBack: ctx.canGoBack,
      showNext: false,
    };
  }, [ctx, copy.nav.next, handleCallNext]);

  const watchSimulator = (
    <WearableDeviceFrame
      incident={ctx.incident}
      phoneConnectivity={ctx.incident.phoneConnectivity}
      watchConnectivity={ctx.incident.watchConnectivity}
      onStartCountdown={ctx.triggerWatchSosCountdown}
      onSendSosNow={() => ctx.startEmergency('self', 'watch')}
      onCancelCountdown={ctx.cancelWatchSos}
      onResetWatchSos={ctx.resetDemo}
      onTriggerFallDemo={ctx.triggerFallDetectionDemo}
      onRespondFallOkay={ctx.respondFallOkay}
      onRespondFallHelp={ctx.respondFallHelp}
      onChangeWatchConnectivity={ctx.setWatchConnectivity}
      onBackToPhone={() => ctx.setDevicePreview('phone')}
    />
  );

  return (
    <>
      <DesktopPhoneStage
        devicePreview={ctx.devicePreview}
        onDevicePreviewChange={ctx.setDevicePreview}
        watchContent={watchSimulator}
      >
        <AppShell
          copy={copy}
          language={ctx.language}
          onLanguageChange={ctx.setLanguage}
          voiceReadoutEnabled={ctx.voiceReadoutEnabled}
          onToggleVoiceReadout={handleToggleVoiceReadout}
          onOpenSetup={() => setSetupOpen(true)}
          onGoHome={() => ctx.navigate('home')}
          contactIndicator={
            <EmergencyContactIndicator
              incident={ctx.incident}
              onOpenSheet={() => setContactSheetOpen(true)}
            />
          }
          statusCapsule={<EmergencyStatusCapsule incident={ctx.incident} />}
          bottomActions={
            <PersistentBottomActions
              backLabel={copy.nav.back}
              nextLabel={bottomConfig.nextLabel}
              showBack={bottomConfig.showBack}
              showNext={bottomConfig.showNext}
              nextPrimary={bottomConfig.nextPrimary}
              onBack={ctx.goBack}
              onNext={bottomConfig.onNext}
            />
          }
          overlay={
            <NetworkDemoControls
              open={setupOpen}
              onOpenChange={setSetupOpen}
              copy={copy}
              phoneConnectivity={ctx.incident.phoneConnectivity}
              isSimulationActive={ctx.incident.incidentStatus !== 'idle'}
              onSelectConnectivity={ctx.setPhoneConnectivity}
              onOpenProfile={() => {
                setSetupOpen(false);
                ctx.navigate('profile');
              }}
              onOpenOnboarding={() => {
                setSetupOpen(false);
                ctx.navigate('onboarding');
              }}
              onOpenWatch={() => {
                setSetupOpen(false);
                ctx.setDevicePreview('watch');
              }}
              onRestartSimulation={() => {
                setSetupOpen(false);
                ctx.resetDemo();
              }}
            />
          }
        >
          {ctx.screen === 'onboarding' && (
            <OnboardingFlow
              profile={ctx.profile}
              onUpdateProfile={ctx.updateProfile}
              onAddContact={ctx.addContact}
              onRemoveContact={ctx.removeContact}
              onComplete={ctx.completeOnboarding}
              onEmergencyBypass={() => {
                ctx.completeOnboarding();
                ctx.startEmergency('self', 'phone');
                ctx.navigate('self_sos');
              }}
            />
          )}

          {ctx.screen === 'home' && (
            <EmergencyActionSelector
              copy={copy}
              contactCount={ctx.profile.contacts.length}
              onSendSos={handleSendSos}
              onHelpSomeone={() => ctx.navigate('bystander_select')}
              onOpenProfile={() => ctx.navigate('profile')}
              onOpenWatch={() => ctx.setDevicePreview('watch')}
            />
          )}

          {ctx.screen === 'self_sos' && (
            <SelfSOS
              copy={copy}
              profile={ctx.profile}
              incident={ctx.incident}
              onDial112={() => ctx.startEmergency('self', 'phone')}
              offlinePanel={renderOfflineRecovery(true)}
            />
          )}

          {ctx.screen === 'bystander_select' && (
            <BystanderScenarioSelector
              copy={copy}
              onSelectHeart={handleSelectHeart}
              onSelectRoad={handleSelectRoad}
              onSelectUnsure={handleSelectUnsure}
            />
          )}

          {ctx.screen === 'bystander_call' && (
            <CallHelpScreen
              copy={copy}
              topic={ctx.bystanderTopic}
              incident={ctx.incident}
              onDial112={() => ctx.startEmergency('bystander', 'phone')}
              offlinePanel={renderOfflineRecovery(false)}
            />
          )}

          {ctx.screen === 'guidance' && (
            <GuidedFirstAidStep
              stepId={ctx.currentStep}
              language={ctx.language}
              onSelectOption={handleGuidanceOption}
            />
          )}

          {ctx.screen === 'offline_helper' && (
            <OfflineHelperPlacard
              incident={ctx.incident}
              profile={ctx.profile}
              onOpenWatch={() => ctx.setDevicePreview('watch')}
            />
          )}

          {ctx.screen === 'profile' && (
            <ProfileScreen
              copy={copy}
              profile={ctx.profile}
              onUpdateProfile={ctx.updateProfile}
              onAddContact={ctx.addContact}
              onRemoveContact={ctx.removeContact}
            />
          )}
        </AppShell>
      </DesktopPhoneStage>

      <ContactStatusSheet
        open={contactSheetOpen}
        onOpenChange={setContactSheetOpen}
        incident={ctx.incident}
      />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SharedIncidentProvider>
        <SahaayaWorkspace />
      </SharedIncidentProvider>
    </MotionConfig>
  );
}

export default App;
