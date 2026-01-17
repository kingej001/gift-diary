import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Globe, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import Header from '@/components/Header'
import FloatingHearts from '@/components/FloatingHearts'
import { useAuth } from '@/hooks/useAuth'
import { useGifts } from '@/hooks/useGifts'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'

interface SettingsProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export default function Settings({ theme, toggleTheme }: SettingsProps) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { gifts } = useGifts(user?.id)
  const [isPublicProfile, setIsPublicProfile] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [user])

  const fetchProfile = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('is_public')
        .eq('id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      
      if (data) {
        setIsPublicProfile(data.is_public)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTogglePublic = async (checked: boolean) => {
    if (!user) return

    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          is_public: checked,
          username: user.email?.split('@')[0] || user.id,
        })

      if (error) throw error

      setIsPublicProfile(checked)
      toast.success(
        checked
          ? 'Your profile is now public! 🌍'
          : 'Your profile is now private 🔒'
      )
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Failed to update profile settings')
    }
  }

  const publicGiftCount = gifts.filter((g) => g.is_public).length
  const shareUrl = `${window.location.origin}/share/${user?.email?.split('@')[0] || user?.id}`

  return (
    <div className="min-h-screen relative">
      <FloatingHearts />
      <Header theme={theme} toggleTheme={toggleTheme} />

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="rounded-2xl"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          {/* Settings Card */}
          <div className="glassmorphism p-8 rounded-3xl space-y-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Settings ⚙️
            </h1>

            {/* Public Profile Toggle */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Public Profile
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Allow others to view your public gifts via a share link
                  </p>
                </div>
                <Switch
                  checked={isPublicProfile}
                  onCheckedChange={handleTogglePublic}
                  disabled={loading}
                />
              </div>

              {isPublicProfile && (
                <div className="p-4 rounded-2xl bg-muted/50 space-y-2">
                  <p className="text-sm font-medium">Your share link:</p>
                  <div className="flex gap-2">
                    <code className="flex-1 p-2 rounded-lg bg-background text-sm break-all">
                      {shareUrl}
                    </code>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(shareUrl)
                        toast.success('Link copied! 📋')
                      }}
                      className="rounded-lg"
                    >
                      Copy
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="space-y-4">
              <Label className="text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Your Stats
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950">
                  <p className="text-3xl font-bold">{gifts.length}</p>
                  <p className="text-sm text-muted-foreground">Total Gifts</p>
                </div>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950 dark:to-pink-950">
                  <p className="text-3xl font-bold">{publicGiftCount}</p>
                  <p className="text-sm text-muted-foreground">Public Gifts</p>
                </div>
              </div>
            </div>

            {/* Theme Info */}
            <div className="p-4 rounded-2xl bg-muted/50">
              <p className="text-sm text-muted-foreground">
                💡 You can toggle dark mode using the moon/sun icon in the header
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}