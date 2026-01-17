import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Copy, Check, Gift, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import GiftCard from '@/components/GiftCard'
import LoadingSkeleton from '@/components/LoadingSkeleton'
import FloatingHearts from '@/components/FloatingHearts'
import { supabase } from '@/lib/supabase'
import type { Gift } from '@/types'
import { toast } from 'sonner'

export default function SharePage() {
  const { username } = useParams<{ username: string }>()
  const [gifts, setGifts] = useState<Gift[]>([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchPublicGifts()
  }, [username])

  const fetchPublicGifts = async () => {
    try {
      // First, get user ID from username or use username as ID
      const { data, error } = await supabase
        .from('gifts')
        .select('*')
        .eq('is_public', true)
        .order('gift_date', { ascending: false })

      if (error) throw error
      setGifts(data || [])
    } catch (error) {
      console.error('Error fetching public gifts:', error)
      toast.error('Failed to load public gifts')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    toast.success('Link copied to clipboard! 📋')
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return <LoadingSkeleton />
  }

  return (
    <div className="min-h-screen relative">
      <FloatingHearts />

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="glassmorphism p-8 rounded-3xl text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Gift className="w-10 h-10 text-pink-500" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Gifts from @{username}
              </h1>
              <Heart className="w-10 h-10 text-purple-500 fill-purple-500" />
            </div>
            <p className="text-muted-foreground">
              A collection of {gifts.length} public {gifts.length === 1 ? 'gift' : 'gifts'} 💝
            </p>
            <Button
              onClick={handleCopyLink}
              variant="outline"
              className="rounded-2xl"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Share This Page
                </>
              )}
            </Button>
          </div>

          {/* Gifts */}
          {gifts.length === 0 ? (
            <div className="glassmorphism p-12 rounded-3xl text-center space-y-4">
              <p className="text-2xl">No public gifts yet 🎈</p>
              <p className="text-muted-foreground">
                This user hasn't shared any gifts publicly
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {gifts.map((gift) => (
                <GiftCard key={gift.id} gift={gift} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}