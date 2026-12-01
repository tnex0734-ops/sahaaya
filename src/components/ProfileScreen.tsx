import { useState } from 'react';
import { Plus } from 'lucide-react';
import { EmergencyContactItem } from '@/components/EmergencyContactItem';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import type { UiCopy } from '@/data/copy';
import type { UserProfile } from '@/types/sahaaya';

interface ProfileScreenProps {
  copy: UiCopy;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onAddContact: (name: string, phone: string) => void;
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

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onAddContact(name, phone);
    setName('');
    setPhone('');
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
            onChange={(e) => setPhone(e.target.value)}
            placeholder={copy.profile.contactPhone}
            aria-label={copy.profile.contactPhone}
          />
          <Button type="submit" variant="secondary">
            <Plus size={18} aria-hidden="true" />
            <span>{copy.profile.addContact}</span>
          </Button>
        </form>
      </div>
    </section>
  );
}
