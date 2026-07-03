import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="container text-center mt-5">
      <h1 className="display-1 fw-bold">404</h1>
      <p className="lead">La página que buscás no existe.</p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>
        Volver al inicio
      </button>
    </div>
  )
}

export default NotFound