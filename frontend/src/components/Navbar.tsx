import './Navbar.css';

interface NavbarProps {
  onCategoryChange: (category: string) => void;
  onChatOpen: () => void;
  onAgregarNoticia: () => void;
}

const Navbar = ({ onCategoryChange, onChatOpen, onAgregarNoticia }: NavbarProps) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Noticias</h1>
        
        <ul className="navbar-menu">
          <li onClick={() => onCategoryChange('')}>Todas</li>
          <li onClick={() => onCategoryChange('Tecnología')}>Tecnología</li>
          <li onClick={() => onCategoryChange('Deportes')}>Deportes</li>
          <li onClick={() => onCategoryChange('Política')}>Política</li>
          <li onClick={() => onCategoryChange('Entretenimiento')}>Entretenimiento</li>
        </ul>

        <div className="navbar-botones">
          <button className="boton-agregar" onClick={onAgregarNoticia}>
            <span className="icono">➕</span>
            Agregar
          </button>
          
          <button className="chat-button" onClick={onChatOpen}>
            <span className="icono">💬</span>
            Chat IA
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;