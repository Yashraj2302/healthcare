import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full px-4 py-2.5 border border-border rounded-lg',
        'bg-background text-foreground placeholder-muted-foreground',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
        'disabled:bg-muted disabled:cursor-not-allowed disabled:opacity-50',
        'resize-none',
        className
      )}
      {...props}
    />
  )
}
