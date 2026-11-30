
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>MODA</h2>
        <p>Fashion & Lifestyle</p>
        <p>Tu estilo, tu esencia.</p>
      </div>

      <div>
        <h3>Explorar</h3>
        <Link to="/">Inicio</Link>
        <Link to="/catalogo">Catálogo</Link>
      </div>

      <div>
        <h3>Mi cuenta</h3>
        <Link to="/login">Iniciar sesión</Link>
        <Link to="/carrito">Mi carrito</Link>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} MODA.
        Proyecto académico de Pruebas de Software.
      </div>
    </footer>
  );
}
