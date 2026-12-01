import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[12px] border-2 border-transparent text-base font-bold leading-snug transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#263A43] active:translate-y-[1px] disabled:cursor-default',
  {
    variants: {
      variant: {
        emergency: 'bg-[#B6473D] text-white hover:bg-[#94352D]',
        confirmed: 'bg-[#356B57] text-white',
        primary: 'bg-[#263A43] text-white hover:bg-[#1B2A31]',
        teal: 'bg-[#4A6B68] text-white hover:bg-[#395452]',
        secondary: 'border-[#4A6B68] bg-white text-[#20282D] hover:bg-[#E9ECEB]',
        quiet: 'border-[#6F7D83] bg-white font-semibold text-[#20282D] hover:bg-[#E9ECEB]',
        ghost: 'bg-transparent text-[#20282D] hover:bg-[#E9ECEB]',
      },
      size: {
        default: 'min-h-[52px] w-full px-4 py-3',
        sos: 'min-h-[76px] w-full px-5 py-4 text-[1.2rem]',
        choice: 'min-h-[60px] w-full px-4 py-3.5 text-[1.02rem]',
        icon: 'min-h-12 min-w-12 px-2.5',
        inline: 'min-h-12 px-3.5 py-2.5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = 'Button';
