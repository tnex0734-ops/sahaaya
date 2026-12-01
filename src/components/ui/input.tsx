import * as React from 'react';
import { cn } from '@/lib/cn';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      'flex min-h-12 w-full rounded-[12px] border border-[#6F7D83] bg-white px-3.5 py-3 text-base text-[#20282D] placeholder:text-[#4E5B61] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43]',
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      'flex min-h-[84px] w-full resize-y rounded-[12px] border border-[#6F7D83] bg-white px-3.5 py-3 text-base text-[#20282D] placeholder:text-[#4E5B61] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43]',
      className,
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = 'Textarea';
