import { useState } from 'react';
import { AlertCircle, MapPin, Plus } from 'lucide-react';
import { EmergencyContactItem } from '@/components/EmergencyContactItem';
import { EmergencySOSButton } from '@/components/EmergencySOSButton';
import { StepProgress } from '@/components/StepProgress';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { isValidPhoneNumber } from '@/lib/incidentHelpers';
import type { UserProfile } from '@/types/sahaaya';

interface OnboardingFlowProps {
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onAddContact: (name: string, phone: string) => boolean;
  onRemoveContact: (id: string) => void;
  onComplete: () => void;
  onEmergencyBypass: () => void;
}

/**
 * Short 3-step optional onboarding flow (Section 05):
 * Step 1: Name
 * Step 2: Multiple trusted contacts with phone validation
 * Step 3: Optional health conditions/allergies + plain-language location notice
 * Includes immediate SOS bypass and Skip at any stage.
 */
export function OnboardingFlow({
  profile,
  onUpdateProfile,
  onAddContact,
  onRemoveContact,
  onComplete,
  onEmergencyBypass,
}: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setPhoneError('Enter a contact name.');
      return;
    }
    if (!isValidPhoneNumber(contactPhone)) {
      setPhoneError('Enter a valid 10 to 15 digit phone number.');
      return;
    }
    const added = onAddContact(contactName, contactPhone);
    if (added) {
      setContactName('');
      setContactPhone('');
      setPhoneError(null);
    }
  };

  return (
    <section className="screen-section" aria-labelledby="onboarding-heading">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1">
          <StepProgress current={step} total={3} label={`Setup · Step ${step} of 3`} />
        </div>
        <Button type="button" variant="quiet" size="inline" onClick={onComplete}>
          Skip setup
        </Button>
      </div>

      {step === 1 && (
        <>
          <div>
            <h1 id="onboarding-heading" className="screen-heading">
              What should we call you?
            </h1>
            <p className="screen-body mt-1.5">
              Optional. Helps identify your card if someone assists you.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="onb-name" className="text-sm font-bold text-[#20282D]">
              Your name (optional)
            </label>
            <Input
              id="onb-name"
              type="text"
              value={profile.name}
              onChange={(e) => onUpdateProfile({ name: e.target.value })}
              placeholder="e.g. Ramesh Kumar"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <Button type="button" variant="primary" onClick={() => setStep(2)}>
              Continue to emergency contacts
            </Button>
            <EmergencySOSButton
              label="Send SOS immediately"
              onClick={onEmergencyBypass}
              size="default"
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div>
            <h1 id="onboarding-heading" className="screen-heading">
              Add emergency contacts
            </h1>
            <p className="screen-body mt-1.5">
              Trusted contacts see simulated live status and location sharing during a demo SOS.
            </p>
          </div>

          {profile.contacts.length > 0 && (
            <div className="flex flex-col gap-2">
              {profile.contacts.map((c) => (
                <EmergencyContactItem
                  key={c.id}
                  contact={c}
                  removeLabel="Remove"
                  onRemove={onRemoveContact}
                />
              ))}
            </div>
          )}

          <form onSubmit={handleAddContact} className="flex flex-col gap-2.5">
            <Input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Contact name (e.g. Asha)"
              aria-label="Contact name"
            />
            <Input
              type="tel"
              value={contactPhone}
              onChange={(e) => {
                setContactPhone(e.target.value);
                if (phoneError) setPhoneError(null);
              }}
              placeholder="Phone number (e.g. +91 98765 43210)"
              aria-label="Phone number"
            />
            {phoneError && (
              <div
                role="alert"
                className="flex items-center gap-1.5 text-sm font-medium text-[#94352D]"
              >
                <AlertCircle size={16} aria-hidden="true" />
                <span>{phoneError}</span>
              </div>
            )}
            <Button type="submit" variant="secondary">
              <Plus size={18} aria-hidden="true" />
              <span>Add emergency contact</span>
            </Button>
          </form>

          {profile.contacts.length === 0 && (
            <Button
              type="button"
              variant="quiet"
              onClick={() => {
                onAddContact('Asha Devi', '+91 98765 43210');
                onAddContact('Kiran Rao', '+91 98111 22334');
              }}
            >
              Add 2 sample demo contacts
            </Button>
          )}

          <div className="flex gap-3 pt-1">
            <Button type="button" variant="quiet" className="flex-1" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="button" variant="primary" className="flex-1" onClick={() => setStep(3)}>
              Next
            </Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div>
            <h1 id="onboarding-heading" className="screen-heading">
              Optional medical &amp; location notes
            </h1>
            <p className="screen-body mt-1.5">
              All fields here are optional. Share only what helps responders.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="onb-conditions" className="text-sm font-bold text-[#20282D]">
              Known health conditions (optional)
            </label>
            <Input
              id="onb-conditions"
              type="text"
              value={profile.conditions}
              onChange={(e) => onUpdateProfile({ conditions: e.target.value })}
              placeholder="e.g. Diabetes, asthma"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="onb-allergies" className="text-sm font-bold text-[#20282D]">
              Allergies (optional)
            </label>
            <Input
              id="onb-allergies"
              type="text"
              value={profile.allergies}
              onChange={(e) => onUpdateProfile({ allergies: e.target.value })}
              placeholder="e.g. Penicillin, peanuts"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="onb-note" className="text-sm font-bold text-[#20282D]">
              Important responder notes (optional)
            </label>
            <Textarea
              id="onb-note"
              value={profile.healthNote}
              onChange={(e) => onUpdateProfile({ healthNote: e.target.value })}
              placeholder="e.g. Uses wheelchair, hard of hearing"
            />
          </div>

          <div className="flex items-start gap-2.5 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] p-3 text-sm text-[#20282D]">
            <MapPin size={18} className="mt-0.5 shrink-0 text-[#365D73]" aria-hidden="true" />
            <span>
              Location access is used to share your nearest landmark with emergency responders and
              trusted contacts. This prototype simulates location locally and never transmits real
              GPS data.
            </span>
          </div>

          <div className="flex gap-3 pt-1">
            <Button type="button" variant="quiet" className="flex-1" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button type="button" variant="primary" className="flex-1" onClick={onComplete}>
              Finish setup
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
