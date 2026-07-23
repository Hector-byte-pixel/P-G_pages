import { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'default' | 'glass' | 'premium'
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const variantStyles = {
  default: 'bg-white border border-surface-100 shadow-card dark:bg-surface-800 dark:border-surface-700',
  glass: 'glass-card',
  premium: 'card-premium',
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function Card({ children, variant = 'default', hover = true, padding = 'md', className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl ${variantStyles[variant]} ${hover ? 'hover:-translate-y-1 hover:shadow-card-hover' : ''} ${paddingStyles[padding]} transition-all duration-500 ease-out ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardImage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-t-2xl -mx-6 -mt-6 mb-6 ${className}`}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function SkeletonCard() {
  return (
    <div className="card-premium p-0 overflow-hidden animate-pulse">
      <div className="h-52 bg-surface-100 dark:bg-surface-700" />
      <div className="p-6 space-y-3">
        <div className="h-4 bg-surface-100 dark:bg-surface-700 rounded-lg w-1/3" />
        <div className="h-5 bg-surface-100 dark:bg-surface-700 rounded-lg w-2/3" />
        <div className="h-4 bg-surface-100 dark:bg-surface-700 rounded-lg w-full" />
      </div>
    </div>
  )
}
