import { useState, useEffect } from 'react'

const Slider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Control de Stock",
      description: "Gestiona tu inventario con precisión y mantén el control total de tus productos.",
      image: "https://via.placeholder.com/800x400/ff6b6b/ffffff?text=Control+de+Stock"
    },
    {
      id: 2,
      title: "Gestión de Productos",
      description: "Organiza y categoriza tus productos con nuestro sistema inteligente de inventario.",
      image: "https://via.placeholder.com/800x400/ffa726/ffffff?text=Gestión+de+Productos"
    },
    {
      id: 3,
      title: "Reportes en Tiempo Real",
      description: "Obtén reportes detallados y análisis de tu inventario al instante.",
      image: "https://via.placeholder.com/800x400/4caf50/ffffff?text=Reportes+en+Tiempo+Real"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="slider-container">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2 className="text-center mb-5">Nuestras Funcionalidades</h2>
          </div>
        </div>
        
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div 
              id="carouselExample" 
              className="carousel slide" 
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                {slides.map((slide, index) => (
                  <div 
                    key={slide.id}
                    className={`carousel-item ${index === currentSlide ? 'active' : ''}`}
                  >
                    <div className="card border-0 shadow">
                      <img 
                        src={slide.image} 
                        className="card-img-top" 
                        alt={slide.title}
                        style={{ height: '300px', objectFit: 'cover' }}
                      />
                      <div className="card-body text-center p-4">
                        <h4 className="card-title">{slide.title}</h4>
                        <p className="card-text text-muted">{slide.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                className="carousel-control-prev" 
                type="button" 
                onClick={goToPrevious}
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              
              <button 
                className="carousel-control-next" 
                type="button" 
                onClick={goToNext}
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
            
            <div className="text-center mt-4">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`btn btn-sm mx-1 ${
                    index === currentSlide ? 'btn-primary' : 'btn-outline-primary'
                  }`}
                  onClick={() => goToSlide(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
