import { useState } from 'react';
import { Plus, X, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';

type AdminView = 'photos' | 'readings';

export function Admin({ onClose }: { onClose: () => void }) {
  const [view, setView] = useState<AdminView>('photos');
  const [loading, setLoading] = useState(false);

  const [photoForm, setPhotoForm] = useState({
    title: '',
    image_url: '',
    location: '',
    date_taken: '',
  });

  const [readingForm, setReadingForm] = useState({
    date: new Date().toISOString().split('T')[0],
    verse_reference: '',
    verse_text: '',
    reflection: '',
  });

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('photos').insert([photoForm]);

      if (error) throw error;

      alert('Foto adicionada com sucesso!');
      setPhotoForm({ title: '', image_url: '', location: '', date_taken: '' });
      window.location.reload();
    } catch (error) {
      alert('Erro ao adicionar foto: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddReading(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('bible_readings').insert([readingForm]);

      if (error) throw error;

      alert('Leitura adicionada com sucesso!');
      setReadingForm({
        date: new Date().toISOString().split('T')[0],
        verse_reference: '',
        verse_text: '',
        reflection: '',
      });
      window.location.reload();
    } catch (error) {
      alert('Erro ao adicionar leitura: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Gerenciar Conteúdo</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setView('photos')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
                view === 'photos'
                  ? 'bg-rose-400 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Fotos
            </button>
            <button
              onClick={() => setView('readings')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
                view === 'readings'
                  ? 'bg-rose-400 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Leituras
            </button>
          </div>

          {view === 'photos' ? (
            <form onSubmit={handleAddPhoto} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Título da Foto
                </label>
                <input
                  type="text"
                  required
                  value={photoForm.title}
                  onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                  placeholder="Ex: Viagem à praia"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  URL da Imagem
                </label>
                <input
                  type="url"
                  required
                  value={photoForm.image_url}
                  onChange={(e) => setPhotoForm({ ...photoForm, image_url: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                  placeholder="https://exemplo.com/foto.jpg"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Dica: Use sites como imgur.com ou imgbb.com para hospedar suas fotos
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Local
                </label>
                <input
                  type="text"
                  value={photoForm.location}
                  onChange={(e) => setPhotoForm({ ...photoForm, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                  placeholder="Ex: Praia de Copacabana, Rio de Janeiro"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={photoForm.date_taken}
                  onChange={(e) => setPhotoForm({ ...photoForm, date_taken: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-rose-400 text-white py-3 px-4 rounded-lg font-semibold hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {loading ? 'Adicionando...' : 'Adicionar Foto'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleAddReading} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  required
                  value={readingForm.date}
                  onChange={(e) => setReadingForm({ ...readingForm, date: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Referência (Ex: João 3:16)
                </label>
                <input
                  type="text"
                  required
                  value={readingForm.verse_reference}
                  onChange={(e) =>
                    setReadingForm({ ...readingForm, verse_reference: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none"
                  placeholder="Ex: Salmos 23:1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Versículo
                </label>
                <textarea
                  required
                  value={readingForm.verse_text}
                  onChange={(e) => setReadingForm({ ...readingForm, verse_text: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none resize-none"
                  placeholder="Digite o texto do versículo aqui..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reflexão (opcional)
                </label>
                <textarea
                  value={readingForm.reflection}
                  onChange={(e) => setReadingForm({ ...readingForm, reflection: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent outline-none resize-none"
                  placeholder="Compartilhe seus pensamentos sobre este versículo..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-rose-400 text-white py-3 px-4 rounded-lg font-semibold hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {loading ? 'Adicionando...' : 'Adicionar Leitura'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
