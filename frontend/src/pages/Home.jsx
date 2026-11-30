
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';

const categories = [
  {
    name: 'Ropa',
    description: 'Encuentra tu estilo',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
    path: '/catalogo?categoria=ropa',
  },
  {
    name: 'Calzado',
    description: 'Cada paso cuenta',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
    path: '/catalogo?categoria=calzado',
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">NUEVA COLECCIÓN</span>

          <h1>Tu estilo,<br />tu esencia.</h1>

          <p>
            Descubre las últimas tendencias en moda y calzado.
            Diseñadas para acompañarte en cada momento.
          </p>

          <Link to="/catalogo" className="primary-button">
            Explorar colección <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      <section className="categories">
        <span className="eyebrow">ENCUENTRA TU ESTILO</span>
        <h2>Explora nuestras categorías</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="category-card"
            >
              <img src={category.image} alt={category.name} />

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>Explorar →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="benefits">
        <div>
          <Truck size={30} />
          <h3>Envíos</h3>
          <p>Moda hasta tu puerta.</p>
        </div>

        <div>
          <ShieldCheck size={30} />
          <h3>Compra segura</h3>
          <p>Protección de tu información.</p>
        </div>

        <div>
          <Headphones size={30} />
          <h3>Atención al cliente</h3>
          <p>Estamos para ayudarte.</p>
        </div>
      </section>
    </main>
  );
}
