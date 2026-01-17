import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { Gift } from '@/types'
import { toast } from 'sonner'

export function useGifts(userId?: string, publicOnly = false) {
  const [gifts, setGifts] = useState<Gift[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGifts()
  }, [userId, publicOnly])

  const fetchGifts = async () => {
    try {
      setLoading(true)
      let query = supabase
        .from('gifts')
        .select('*')
        .order('gift_date', { ascending: false })

      if (userId) {
        query = query.eq('user_id', userId)
      }

      if (publicOnly) {
        query = query.eq('is_public', true)
      }

      const { data, error } = await query

      if (error) throw error
      setGifts(data || [])
    } catch (error) {
      console.error('Error fetching gifts:', error)
      toast.error('Failed to load gifts')
    } finally {
      setLoading(false)
    }
  }

  const addGift = async (gift: Omit<Gift, 'id' | 'created_at'>) => {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .insert([gift])
        .select()
        .single()

      if (error) throw error

      setGifts((prev) => [data, ...prev])
      return data
    } catch (error) {
      console.error('Error adding gift:', error)
      throw error
    }
  }

  const deleteGift = async (id: string) => {
    try {
      const { error } = await supabase.from('gifts').delete().eq('id', id)

      if (error) throw error

      setGifts((prev) => prev.filter((g) => g.id !== id))
    } catch (error) {
      console.error('Error deleting gift:', error)
      throw error
    }
  }

  return {
    gifts,
    loading,
    fetchGifts,
    addGift,
    deleteGift,
  }
}