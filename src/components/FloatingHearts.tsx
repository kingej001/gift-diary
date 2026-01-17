import { Heart } from 'lucide-react'

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <Heart
        className="absolute top-20 left-10 text-pink-300 opacity-20 animate-float"
        size={32}
      />
      <Heart
        className="absolute top-40 right-20 text-purple-300 opacity-15 animate-bounce-slow"
        size={24}
      />
      <Heart
        className="absolute bottom-32 left-1/4 text-pink-200 opacity-10 animate-float"
        size={40}
        style={{ animationDelay: '1s' }}
      />
      <Heart
        className="absolute bottom-20 right-1/3 text-purple-200 opacity-20 animate-bounce-slow"
        size={28}
        style={{ animationDelay: '1.5s' }}
      />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-pink-100 opacity-5 text-9xl animate-pulse">
        ✨
      </div>
    </div>
  )
}