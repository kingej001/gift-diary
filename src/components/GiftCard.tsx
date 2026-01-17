import { format } from 'date-fns'
import { Gift, Lock, Globe, Trash2, Heart } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Gift as GiftType } from '@/types'

interface GiftCardProps {
  gift: GiftType
  onDelete?: (id: string) => void
  showActions?: boolean
}

export default function GiftCard({ gift, onDelete, showActions = false }: GiftCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-primary/30 rounded-3xl">
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-300 to-purple-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                To: {gift.recipient} <Heart className="w-4 h-4 text-pink-500 inline" />
              </h3>
              <p className="text-sm text-muted-foreground">
                {format(new Date(gift.gift_date), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {gift.is_public ? (
              <Globe className="w-5 h-5 text-green-500" title="Public" />
            ) : (
              <Lock className="w-5 h-5 text-muted-foreground" title="Private" />
            )}
            {showActions && onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(gift.id)}
                className="hover:bg-destructive/10 hover:text-destructive rounded-full"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Image */}
        {gift.image_url && (
          <div className="rounded-2xl overflow-hidden">
            <img
              src={gift.image_url}
              alt={gift.description}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Content */}
        <div className="space-y-2">
          <p className="font-medium text-foreground">{gift.description}</p>
          {gift.note && (
            <p className="text-sm text-muted-foreground italic border-l-4 border-primary/30 pl-3">
              "{gift.note}"
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}