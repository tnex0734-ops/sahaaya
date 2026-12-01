import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { EmergencyContact } from '@/types/sahaaya';

interface EmergencyContactItemProps {
  contact: EmergencyContact;
  removeLabel: string;
  onRemove: (id: string) => void;
}

export function EmergencyContactItem({
  contact,
  removeLabel,
  onRemove,
}: EmergencyContactItemProps) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#D8DEDE] bg-[#F3F4F2] px-3.5 py-2.5">
      <span className="min-w-0 truncate text-sm text-[#20282D]">
        <strong className="font-bold">{contact.name}</strong> · {contact.phone}
      </span>
      <Button
        type="button"
        variant="quiet"
        size="icon"
        onClick={() => onRemove(contact.id)}
        aria-label={`${removeLabel} ${contact.name}`}
      >
        <Trash2 size={16} aria-hidden="true" />
      </Button>
    </div>
  );
}
