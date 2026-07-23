interface BadgeProps {
  children: React.ReactNode
  variant?: 'brand' | 'success' | 'warning' | 'info' | 'default'
  className?: string
}

const variants = {
  brand: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  info: 'bg-accent-100 text-accent-700 dark:bg-accent-500/20 dark:text-accent-300',
  default: 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export function Skeleton({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`skeleton ${className}`} style={style} />
  )
}

export function SkeletonLine({ width = '100%' }: { width?: string }) {
  return <Skeleton className={`h-4 rounded-lg`} style={{ width }} />
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100 tracking-tight">{title}</h2>
        {subtitle && <p className="text-surface-500 dark:text-surface-400 mt-1">{subtitle}</p>}
      </div>
      {children && <div>{children}</div>}
    </div>
  )
}

export function EmptyState({ icon, title, description, action }: {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && <div className="text-surface-300 dark:text-surface-600 mb-4">{icon}</div>}
      <h3 className="text-lg font-semibold text-surface-700 dark:text-surface-200 mb-2">{title}</h3>
      {description && <p className="text-surface-400 dark:text-surface-500 text-sm mb-6 max-w-sm">{description}</p>}
      {action}
    </div>
  )
}
