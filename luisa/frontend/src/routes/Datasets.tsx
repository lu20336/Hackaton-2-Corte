import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { datasetsApi } from '../services/api'

interface Product {
  id: number;
  name: string;
  description: string;
  tags: string[];
  createdAt: string;
  size: number;
}

const Datasets: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await datasetsApi.getAll();
      
      if (response.success && response.data) {
        setProducts(response.data);
      } else {
        setError(response.error || 'Error al cargar productos');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
          <div className="text-center">
            <div className="loading mb-3"></div>
            <p>Cargando datasets...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="display-6 fw-bold">
                <i className="bi bi-boxes text-primary"></i> Productos
              </h1>
              <p className="text-muted">Gestiona tu inventario de productos</p>
            </div>
            <Link to="/datasets/new" className="btn btn-primary">
              <i className="bi bi-plus-circle"></i> Nuevo Producto
            </Link>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle"></i> {error}
              <button 
                className="btn btn-sm btn-outline-danger ms-2" 
                onClick={loadProducts}
              >
                Reintentar
              </button>
            </div>
          )}

          {products.length === 0 && !error ? (
            <div className="text-center py-5">
              <i className="bi bi-boxes text-muted" style={{ fontSize: '4rem' }}></i>
              <h4 className="mt-3 text-muted">No hay productos</h4>
              <p className="text-muted">Comienza agregando tu primer producto</p>
              <Link to="/datasets/new" className="btn btn-primary">
                <i className="bi bi-plus-circle"></i> Agregar Producto
              </Link>
            </div>
          ) : (
            <div className="card">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Producto</th>
                        <th>Descripción</th>
                        <th>Categorías</th>
                        <th>Stock</th>
                        <th>Fecha</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <i className="bi bi-box text-success me-2"></i>
                              <strong>{product.name}</strong>
                            </div>
                          </td>
                          <td>
                            <span className="text-muted">
                              {product.description.length > 50 
                                ? `${product.description.substring(0, 50)}...` 
                                : product.description
                              }
                            </span>
                          </td>
                          <td>
                            <div className="d-flex flex-wrap gap-1">
                              {product.tags.slice(0, 2).map((tag, index) => (
                                <span key={index} className="badge bg-secondary">
                                  {tag}
                                </span>
                              ))}
                              {product.tags.length > 2 && (
                                <span className="badge bg-light text-dark">
                                  +{product.tags.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td>
                            <span className="text-muted">
                              {product.size} unidades
                            </span>
                          </td>
                          <td>
                            <span className="text-muted">
                              {formatDate(product.createdAt)}
                            </span>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm">
                              <button className="btn btn-outline-primary">
                                <i className="bi bi-eye"></i>
                              </button>
                              <button className="btn btn-outline-success">
                                <i className="bi bi-pencil"></i>
                              </button>
                              <button className="btn btn-outline-danger">
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Datasets;
