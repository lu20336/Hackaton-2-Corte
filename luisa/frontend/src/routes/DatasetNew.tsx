import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { datasetsApi } from '../services/api'

const DatasetNew: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    tags: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validaciones
    if (!selectedFile.type.startsWith('image/')) {
      setError('Solo se permiten archivos de imagen');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) { // 10MB
      setError('El archivo no puede ser mayor a 10MB');
      return;
    }

    setFile(selectedFile);
    setError('');
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validaciones
      if (!formData.name.trim()) {
        setError('El nombre es obligatorio');
        setLoading(false);
        return;
      }

      if (!formData.description.trim()) {
        setError('La descripción es obligatoria');
        setLoading(false);
        return;
      }

      if (!file) {
        setError('Debes seleccionar una imagen del producto');
        setLoading(false);
        return;
      }

      const tags = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('tags', JSON.stringify(tags));
      formDataToSend.append('file', file);

      const response = await datasetsApi.createWithFile(formDataToSend);
      
      if (response.success) {
        navigate('/datasets');
      } else {
        setError(response.error || 'Error al agregar el producto');
      }
    } catch (err) {
      setError('Error de conexión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="d-flex align-items-center mb-4">
            <button 
              className="btn btn-outline-secondary me-3"
              onClick={() => navigate('/datasets')}
            >
              <i className="bi bi-arrow-left"></i> Volver
            </button>
            <div>
              <h1 className="display-6 fw-bold mb-0">
                <i className="bi bi-plus-circle text-primary"></i> Nuevo Producto
              </h1>
              <p className="text-muted">Agrega un nuevo producto al inventario</p>
            </div>
          </div>

          <div className="card shadow">
            <div className="card-body p-4">
              {error && (
                <div className="alert alert-danger" role="alert">
                  <i className="bi bi-exclamation-triangle"></i> {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        <i className="bi bi-tag"></i> Nombre del producto
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        disabled={loading}
                        placeholder="Ej: Laptop Dell XPS 13"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="description" className="form-label">
                        <i className="bi bi-card-text"></i> Descripción
                      </label>
                      <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        rows={4}
                        value={formData.description}
                        onChange={handleInputChange}
                        required
                        disabled={loading}
                        placeholder="Describe las características y especificaciones del producto..."
                      />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="tags" className="form-label">
                        <i className="bi bi-bookmark"></i> Categorías
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="tags"
                        name="tags"
                        value={formData.tags}
                        onChange={handleInputChange}
                        disabled={loading}
                        placeholder="electrónicos, computadoras, laptops (separadas por comas)"
                      />
                      <div className="form-text">
                        Separa las categorías con comas
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="file" className="form-label">
                        <i className="bi bi-image"></i> Imagen del producto
                      </label>
                      <input
                        type="file"
                        className="form-control"
                        id="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={loading}
                        required
                      />
                      <div className="form-text">
                        Máximo 10MB. Solo archivos de imagen.
                      </div>
                    </div>

                    {file && (
                      <div className="mb-3">
                        <div className="alert alert-info">
                          <i className="bi bi-info-circle"></i>
                          <strong>Imagen seleccionada:</strong> {file.name} 
                          ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                      </div>
                    )}

                    {file && (
                      <div className="mb-4">
                        <h6>Previsualización de la imagen:</h6>
                        <div className="text-center">
                          <img 
                            src={URL.createObjectURL(file)} 
                            alt="Preview" 
                            className="img-fluid rounded shadow-sm"
                            style={{ maxHeight: '200px', maxWidth: '100%' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading || !file}
                  >
                    {loading ? (
                      <>
                        <span className="loading me-2"></span>
                        Agregando producto...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle"></i> Agregar Producto
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate('/datasets')}
                    disabled={loading}
                  >
                    <i className="bi bi-x-circle"></i> Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetNew;
