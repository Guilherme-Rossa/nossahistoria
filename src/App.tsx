import { useState } from 'react';
import { Settings } from 'lucide-react';
import { Hero } from './components/Hero';
import { PhotoGallery } from './components/PhotoGallery';
import { DailyReading } from './components/DailyReading';
import { Admin } from './components/Admin';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <button
        onClick={() => setShowAdmin(true)}
        className="fixed bottom-6 right-6 bg-rose-400 text-white p-4 rounded-full shadow-lg hover:bg-rose-500 transition-all hover:scale-110 z-40"
        title="Gerenciar conteúdo"
      >
        <Settings className="w-6 h-6" />
      </button>

      <Hero />
      <DailyReading />
      <PhotoGallery />

      <footer className="bg-gradient-to-r from-rose-100 to-pink-100 py-8 text-center">
        <p className="text-gray-600">
          Feito com amor para nós dois
        </p>
      </footer>

      {showAdmin && <Admin onClose={() => setShowAdmin(false)} />}
    </div>
  );
}

export default App;
