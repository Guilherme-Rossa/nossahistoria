import { useEffect, useState } from 'react';
import { BookOpen, Calendar, Heart } from 'lucide-react';
import { supabase, type BibleReading } from '../lib/supabase';

export function DailyReading() {
  const [reading, setReading] = useState<BibleReading | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodayReading();
  }, []);

  async function loadTodayReading() {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('bible_readings')
        .select('*')
        .eq('date', today)
        .maybeSingle();

      if (error) throw error;
      setReading(data);
    } catch (error) {
      console.error('Error loading reading:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-400"></div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen className="w-12 h-12 text-rose-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Leitura de Hoje</h2>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Calendar className="w-5 h-5" />
            <span>{new Date().toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
        </div>

        {!reading ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <p className="text-gray-500">Ainda não há uma leitura para hoje. Em breve teremos uma palavra especial!</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="mb-6">
              <span className="inline-block bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-semibold">
                {reading.verse_reference}
              </span>
            </div>

            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic border-l-4 border-rose-300 pl-6">
              "{reading.verse_text}"
            </blockquote>

            {reading.reflection && (
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border-2 border-rose-100">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-rose-400" />
                  <h3 className="font-semibold text-gray-800">Reflexão</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{reading.reflection}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
