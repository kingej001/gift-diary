import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { format } from 'date-fns'
import { CalendarIcon, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/useAuth'
import { useGifts } from '@/hooks/useGifts'
import Confetti from 'react-confetti'

const giftSchema = z.object({
  recipient: z.string().min(1, 'Recipient name is required'),
  description: z.string().min(1, 'Description is required'),
  note: z.string().optional(),
  gift_date: z.date(),
  is_public: z.boolean(),
  image_url: z.string().url().optional().or(z.literal('')),
})

type GiftFormData = z.infer<typeof giftSchema>

interface GiftFormProps {
  onSuccess: () => void
}

export default function GiftForm({ onSuccess }: GiftFormProps) {
  const { user } = useAuth()
  const { addGift } = useGifts(user?.id)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<GiftFormData>({
    resolver: zodResolver(giftSchema),
    defaultValues: {
      gift_date: new Date(),
      is_public: false,
    },
  })

  const giftDate = watch('gift_date')
  const isPublic = watch('is_public')

  const onSubmit = async (data: GiftFormData) => {
    if (!user) return

    setIsSubmitting(true)
    try {
      await addGift({
        user_id: user.id,
        recipient: data.recipient,
        description: data.description,
        note: data.note || '',
        gift_date: format(data.gift_date, 'yyyy-MM-dd'),
        is_public: data.is_public,
        image_url: data.image_url || null,
      })

      // Show confetti celebration
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)

      toast.success('Gift logged successfully! 🎁✨', {
        description: `Your gift for ${data.recipient} has been saved`,
      })

      onSuccess()
    } catch (error) {
      toast.error('Failed to save gift', {
        description: 'Please try again',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Recipient */}
        <div className="space-y-2">
          <Label htmlFor="recipient" className="flex items-center gap-2">
            <span>Recipient</span>
            <span className="text-pink-500">💝</span>
          </Label>
          <Input
            id="recipient"
            placeholder="Who did you give this gift to?"
            {...register('recipient')}
            className="rounded-2xl"
          />
          {errors.recipient && (
            <p className="text-sm text-destructive">{errors.recipient.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="flex items-center gap-2">
            <span>Description</span>
            <span className="text-purple-500">🎁</span>
          </Label>
          <Textarea
            id="description"
            placeholder="What was the gift?"
            {...register('description')}
            className="rounded-2xl min-h-[100px]"
          />
          {errors.description && (
            <p className="text-sm text-destructive">{errors.description.message}</p>
          )}
        </div>

        {/* Note */}
        <div className="space-y-2">
          <Label htmlFor="note" className="flex items-center gap-2">
            <span>Note (Optional)</span>
            <span className="text-blue-500">✨</span>
          </Label>
          <Textarea
            id="note"
            placeholder="Any special memory or message?"
            {...register('note')}
            className="rounded-2xl"
          />
        </div>

        {/* Date */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <span>Date</span>
            <span className="text-yellow-500">📅</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal rounded-2xl',
                  !giftDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {giftDate ? format(giftDate, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl">
              <Calendar
                mode="single"
                selected={giftDate}
                onSelect={(date) => date && setValue('gift_date', date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <Label htmlFor="image_url" className="flex items-center gap-2">
            <span>Image URL (Optional)</span>
            <span className="text-green-500">🖼️</span>
          </Label>
          <Input
            id="image_url"
            type="url"
            placeholder="https://example.com/image.jpg"
            {...register('image_url')}
            className="rounded-2xl"
          />
          {errors.image_url && (
            <p className="text-sm text-destructive">{errors.image_url.message}</p>
          )}
        </div>

        {/* Public toggle */}
        <div className="flex items-center justify-between rounded-2xl bg-muted/50 p-4">
          <div className="space-y-0.5">
            <Label htmlFor="is_public" className="flex items-center gap-2 cursor-pointer">
              <span>Make this gift public</span>
              <span className="text-lg">🌍</span>
            </Label>
            <p className="text-sm text-muted-foreground">
              Allow others to see this in your shared gift list
            </p>
          </div>
          <Switch
            id="is_public"
            checked={isPublic}
            onCheckedChange={(checked) => setValue('is_public', checked)}
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-2xl h-12 text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          {isSubmitting ? 'Saving...' : 'Log This Gift! 🎁'}
        </Button>
      </form>
    </>
  )
}