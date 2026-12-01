import { useState } from 'react';
import { AlertCircle, Plus } from 'lucide-react';
import { EmergencyContactItem } from '@/components/EmergencyContactItem';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { isValidPhoneNumber } from '@/lib/incidentHelpers';
import type { UiCopy } from '@/data/copy';
import type { UserProfile } from '@/types/sahaaya';

interface ProfileScreenProps {
  copy: UiCopy;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onAddContact: (name: string, phone: string) => boolean;
  onRemoveContact: (id: string) => void;
}

export function ProfileScreen({
  copy,
  profile,
  onUpdateProfile,
  onAddContact,
  onRemoveContact,
}: ProfileScreenProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setPhoneError('Enter a contact name.');
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setPhoneError('Enter a valid 10 to 15 digit phone number.');
      return;
    }
    const added = onAddContact(name, phone);
    if (added) {
      setName('');
      setPhone('');
      setPhoneError(null);
    }
  };

  return (
    <section className="screen-section" aria-labelledby="profile-heading">
      <h1 id="profile-heading" className="screen-heading">
        {copy.profile.heading}
      </h1>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prof-name" className="text-sm font-bold text-[#20282D]">
          {copy.profile.nameLabel}
        </label>
        <Input
          id="prof-name"
          type="text"
          value={profile.name}
          onChange={(e) => onUpdateProfile({ name: e.target.value })}
          placeholder={copy.profile.namePlaceholder}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prof-conditions" className="text-sm font-bold text-[#20282D]">
          Known conditions (optional)
        </label>
        <Input
          id="prof-conditions"
          type="text"
          value={profile.conditions}
          onChange={(e) => onUpdateProfile({ conditions: e.target.value })}
          placeholder="e.g. Diabetes, asthma"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prof-allergies" className="text-sm font-bold text-[#20282D]">
          Allergies (optional)
        </label>
        <Input
          id="prof-allergies"
          type="text"
          value={profile.allergies}
          onChange={(e) => onUpdateProfile({ allergies: e.target.value })}
          placeholder="e.g. Penicillin"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prof-health" className="text-sm font-bold text-[#20282D]">
          {copy.profile.healthLabel}
        </label>
        <Textarea
          id="prof-health"
          value={profile.healthNote}
          onChange={(e) => onUpdateProfile({ healthNote: e.target.value })}
          placeholder={copy.profile.healthPlaceholder}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-bold text-[#20282D]">{copy.profile.contactsTitle}</span>
        {profile.contacts.map((c) => (
          <EmergencyContactItem
            key={c.id}
            contact={c}
            removeLabel={copy.profile.remove}
            onRemove={onRemoveContact}
          />
        ))}

        <form onSubmit={handleAdd} className="flex flex-col gap-2">
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.profile.contactName}
            aria-label={copy.profile.contactName}
          />
          <Input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError(null);
            }}
            placeholder={copy.profile.contactPhone}
            aria-label={copy.profile.contactPhone}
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
            <span>{copy.profile.addContact}</span>
          </Button>
        </form>
      </div>
    </section>
  );
}
