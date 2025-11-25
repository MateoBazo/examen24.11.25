import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import NewsCard from './components/NewsCard';
import ChatModal from './components/ChatModal';
import FormularioAgregarNoticia from './components/FormularioAgregarNoticia';
import { newsService } from './services/api';
import type { News } from './services/api';

function App() {
  const [news, setNews] = useState<News[]>([]);
  const [chatAbierto, setChatAbierto] = useState(false);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarNews();
  }, []);

  const cargarNews = async (categoria: string = '') => {
    setCargando(true);
    try {
      const datos = categoria 
        ? await newsService.getNewsByCategory(categoria)
        : await newsService.getAllNews();
      setNews(datos);
    } catch (error) {
      console.error('Error cargando noticias:', error);
    } finally {
      setCargando(false);
    }
  };

  const manejarCambioCategoria = (categoria: string) => {
    cargarNews(categoria);
  };

  const manejarClickNews = (newsItem: News) => {
    alert(`Noticia: ${newsItem.titulo}`);
  };

  const manejarNoticiaAgregada = () => {
    cargarNews();
    setFormularioAbierto(false);
  };

  return (
    <div className="app">
      <Navbar 
        onCategoryChange={manejarCambioCategoria}
        onChatOpen={() => setChatAbierto(true)}
        onAgregarNoticia={() => setFormularioAbierto(true)}
      />
      
      <main className="contenido-principal">
        <div className="news-grid">
          {cargando ? (
            <p className="mensaje-cargando">Cargando noticias...</p>
          ) : news.length === 0 ? (
            <p className="mensaje-vacio">No hay noticias disponibles</p>
          ) : (
            news.map((newsItem) => (
              <NewsCard 
                key={newsItem.id} 
                news={newsItem}
                onClick={() => manejarClickNews(newsItem)}
              />
            ))
          )}
        </div>
      </main>

      <ChatModal 
        isOpen={chatAbierto}
        onClose={() => setChatAbierto(false)}
      />

      {formularioAbierto && (
        <FormularioAgregarNoticia 
          alAgregarNoticia={manejarNoticiaAgregada}
          alCerrar={() => setFormularioAbierto(false)}
        />
      )}
    </div>
  );
}

export default App;