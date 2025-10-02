import { Link } from 'react-router-dom'
import Slider from '../components/Slider'

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Sistema de Gestión de Inventario
              </h1>
              <p className="lead mb-4">
                Controla tu inventario de manera profesional y eficiente. 
                Gestiona productos, stock y reportes con nuestra plataforma 
                integral de inventario.
              </p>
              <div className="d-flex gap-3">
                <Link to="/datasets" className="btn btn-light btn-lg">
                  <i className="bi bi-boxes"></i> Ver Productos
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg">
                  <i className="bi bi-person-plus"></i> Registrarse
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-image">
                <i className="bi bi-boxes" style={{ fontSize: '200px', opacity: 0.3 }}></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="display-5 fw-bold">Características Principales</h2>
              <p className="lead text-muted">
                Todo lo que necesitas para gestionar tu inventario de manera profesional
              </p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className="bi bi-box-seam text-primary" style={{ fontSize: '3rem' }}></i>
                  </div>
                  <h5 className="card-title">Gestión de Productos</h5>
                  <p className="card-text text-muted">
                    Administra tu catálogo de productos con categorías, 
                    precios y descripciones detalladas.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className="bi bi-graph-up text-success" style={{ fontSize: '3rem' }}></i>
                  </div>
                  <h5 className="card-title">Control de Stock</h5>
                  <p className="card-text text-muted">
                    Monitorea niveles de inventario en tiempo real con alertas 
                    automáticas de stock bajo.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className="bi bi-bar-chart text-warning" style={{ fontSize: '3rem' }}></i>
                  </div>
                  <h5 className="card-title">Reportes Avanzados</h5>
                  <p className="card-text text-muted">
                    Genera reportes detallados de ventas, movimientos de stock 
                    y análisis de rendimiento de productos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slider Section */}
      <Slider />
    </>
  );
};

export default Home;
