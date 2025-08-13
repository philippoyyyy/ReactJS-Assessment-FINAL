import { useNavigate } from 'react-router-dom'

function ErrorPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/homepage');
  };

  return (
    <div className="container d-flex justify-content-start mt-5">
      <div>
        <button onClick={handleBack} style={{ border: 'none', background: 'none', padding: 0, marginTop: '5px' }}>
          <span className="material-symbols-outlined"  
            style={{ fontSize: '25px', marginRight: '30px' }}>
            arrow_back
          </span>
        </button>
      </div>
      <div className="error-display-container mt-5">
        <span className="material-symbols-outlined" style={{ fontSize: '50px' }}> error </span>
        <h2 className="fw-bold mt-1">Oops! Page Not Found</h2>
        <p className="text-muted">
          Sorry, the requested page is not found. Please check the URL again.
        </p>
      </div>
    </div>
  );
}

export default ErrorPage;
