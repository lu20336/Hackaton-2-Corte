const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>Inventario Pro</h5>
            <p className="mb-0">Sistema de gestión de inventario para empresas.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0">
              <i className="bi bi-envelope"></i> luisalopez@sistemas.edu
            </p>
            <p className="mb-0">
              <i className="bi bi-telephone"></i> 
            </p>
          </div>
        </div>
        <hr className="my-3" />
        <div className="row">
          <div className="col-12 text-center">
            <p className="mb-0">&copy; .</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
