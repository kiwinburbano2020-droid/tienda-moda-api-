
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, User, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        MODA
        <span>FASHION & LIFESTYLE</span>
      </Link>

      <nav className={`nav-links ${open ? 'active' : ''}`}>
        <Link to="/" onClick={() => setOpen(false)}>Inicio</Link>
        <Link to="/catalogo" onClick={() => setOpen(false)}>Catálogo</Link>
        <Link to="/catalogo?categoria=ropa" onClick={() => setOpen(false)}>Ropa</Link>
        <Link to="/catalogo?categoria=calzado" onClick={() => setOpen(false)}>Calzado</Link>
      </nav>

      <div className="nav-actions">
        <Link to="/login" aria-label="Iniciar sesión">
          <User size={23} />
        </Link>

        <Link to="/carrito" aria-label="Carrito">
          <ShoppingBag size={23} />
        </Link>

        <button
          className="menu-toggle"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
