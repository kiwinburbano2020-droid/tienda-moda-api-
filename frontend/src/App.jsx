
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

function PendingPage({ title }) {
  return (
    <section className="pending-page">
      <h1>{title}</h1>
      <p>Estamos desarrollando esta sección.</p>
      <Link to="/" className="primary-button">
        Volver al inicio
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<PendingPage title="Catálogo" />} />
        <Route path="/login" element={<PendingPage title="Iniciar sesión" />} />
        <Route path="/carrito" element={<PendingPage title="Mi carrito" />} />
        <Route path="*" element={<PendingPage title="Página no encontrada" />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
