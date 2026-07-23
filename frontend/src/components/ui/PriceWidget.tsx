import { Tag } from 'lucide-react'

interface PriceWidgetProps {
  price: number
  discount_price?: number | null
  promo_label?: string | null
  className?: string
}

export default function PriceWidget({ price, discount_price, promo_label, className = '' }: PriceWidgetProps) {
  if (!price || price <= 0) return null

  const hasDiscount = discount_price && discount_price > 0 && discount_price < price
  const displayPrice = hasDiscount ? discount_price : price
  const discountPercent = hasDiscount ? Math.round(((price - discount_price) / price) * 100) : 0

  return (
    <div className={`relative ${className}`}>
      {promo_label && (
        <span className="absolute -top-2.5 -right-2.5 z-10 inline-flex items-center gap-1 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md animate-pulse">
          <Tag size={10} />
          {promo_label}
        </span>
      )}

      <div className="flex items-baseline gap-2">
        <span className={`font-black tracking-tight ${hasDiscount ? 'text-red-500' : 'text-surface-900 dark:text-surface-100'}`}>
          ${displayPrice?.toLocaleString()}
        </span>
        {hasDiscount && (
          <span className="text-sm text-surface-400 line-through font-medium">
            ${price?.toLocaleString()}
          </span>
        )}
      </div>

      {hasDiscount && discountPercent > 0 && (
        <span className="text-[11px] font-semibold text-red-500">
          −{discountPercent}%
        </span>
      )}
    </div>
  )
}
