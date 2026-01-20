import { Heart } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Heart className="w-16 h-16 text-rose-400 mx-auto mb-6 animate-pulse" />
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          Nossa História
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Um espaço especial para guardar nossos momentos e crescer juntos em fé
        </p>
        <div className="flex items-center justify-center gap-4 text-rose-500">
          <div className="h-1 w-16 bg-rose-300 rounded"></div>
          <Heart className="w-5 h-5" />
          <div className="h-1 w-16 bg-rose-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}
