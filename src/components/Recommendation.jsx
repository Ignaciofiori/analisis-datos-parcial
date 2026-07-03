function Recommendation({ mejor }) {
  if (!mejor) {
    return (
      <div className="card p-4 mt-4">
        <h5 className="mb-3">Recomendación</h5>
        <p className="text-muted">Ingresá las tasas para ver la recomendación.</p>
      </div>
    )
  }

  return (
    <div className="card p-4 mt-4">
      <h5 className="mb-3">Recomendación</h5>
      <div className="alert alert-success">
        <p className="mb-1">
          <strong>Banco:</strong> {mejor.banco}
        </p>
        <p className="mb-1">
          <strong>Modalidad:</strong> {mejor.modalidad}
        </p>
        <p className="mb-0">
          <strong>Rendimiento final:</strong> ${mejor.monto.toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default Recommendation