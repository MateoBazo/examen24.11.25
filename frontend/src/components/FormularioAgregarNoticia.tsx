import { useState } from 'react';
import './FormularioAgregarNoticia.css';
import { newsService } from '../services/api';

interface FormularioAgregarNoticiaProps {
  alAgregarNoticia: () => void;
  alCerrar: () => void;
}

const FormularioAgregarNoticia = ({ alAgregarNoticia, alCerrar }: FormularioAgregarNoticiaProps) => {
  const [datosFormulario, setDatosFormulario] = useState({
    titulo: '',
    contenido: '',
    categoria: 'Tecnología',
    imagen: ''
  });

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await newsService.createNews(datosFormulario);
      alert('Noticia creada exitosamente');
      setDatosFormulario({
        titulo: '',
        contenido: '',
        categoria: 'Tecnología',
        imagen: ''
      });
      alAgregarNoticia();
    } catch (error) {
      console.error('Error creando noticia:', error);
      alert('Error al crear la noticia');
    }
  };

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setDatosFormulario({
      ...datosFormulario,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay" onClick={alCerrar}>
      <div className="modal-formulario" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Agregar Nueva Noticia</h2>
          <button className="boton-cerrar" onClick={alCerrar}>✕</button>
        </div>

        <form onSubmit={manejarEnvio} className="formulario-noticia">
          <div className="campo-formulario">
            <label htmlFor="titulo">Título</label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              value={datosFormulario.titulo}
              onChange={manejarCambio}
              required
              placeholder="Título de la noticia"
            />
          </div>

          <div className="campo-formulario">
            <label htmlFor="categoria">Categoría</label>
            <select
              id="categoria"
              name="categoria"
              value={datosFormulario.categoria}
              onChange={manejarCambio}
              required
            >
              <option value="Tecnología">Tecnología</option>
              <option value="Deportes">Deportes</option>
              <option value="Política">Política</option>
              <option value="Entretenimiento">Entretenimiento</option>
            </select>
          </div>

          <div className="campo-formulario">
            <label htmlFor="imagen">URL de la Imagen</label>
            <input
              type="url"
              id="imagen"
              name="imagen"
              value={datosFormulario.imagen}
              onChange={manejarCambio}
              required
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </div>

          <div className="campo-formulario">
            <label htmlFor="contenido">Contenido</label>
            <textarea
              id="contenido"
              name="contenido"
              value={datosFormulario.contenido}
              onChange={manejarCambio}
              required
              rows={6}
              placeholder="Contenido de la noticia..."
            />
          </div>

          <button type="submit" className="boton-enviar">
            Publicar Noticia
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormularioAgregarNoticia;