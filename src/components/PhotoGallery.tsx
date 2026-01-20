import { useEffect, useState } from 'react';
import { Camera, MapPin, Calendar } from 'lucide-react';
import { supabase, type Photo } from '../lib/supabase';

export function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  useEffect(() => {
    loadPhotos();
  }, []);

  async function loadPhotos() {
    try {
      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error('Error loading photos:', error);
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
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <Camera className="w-12 h-12 text-rose-400 mx-auto mb-4" />
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Nossas Viagens</h2>
        <p className="text-gray-600">Momentos especiais que vivemos juntos</p>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Nenhuma foto ainda. Em breve teremos lindas memórias aqui!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="aspect-square bg-gradient-to-br from-rose-100 to-pink-100">
                <img
                  src={photo.image_url}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">{photo.title}</h3>
                  {photo.location && (
                    <div className="flex items-center gap-2 text-sm mb-1">
                      <MapPin className="w-4 h-4" />
                      <span>{photo.location}</span>
                    </div>
                  )}
                  {photo.date_taken && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(photo.date_taken).toLocaleDateString('pt-BR')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="max-w-4xl w-full">
            <img
              src={selectedPhoto.image_url}
              alt={selectedPhoto.title}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="text-white text-center mt-4">
              <h3 className="text-2xl font-semibold mb-2">{selectedPhoto.title}</h3>
              {selectedPhoto.location && (
                <p className="text-gray-300">{selectedPhoto.location}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
