const bancos = ['Nación', 'Provincia', 'Hipotecario']
const años = [2023, 2024, 2025]

function InputTable({ tasas, onChange, onClear }) {
  return (
    <div className="card p-4">
      <h5 className="mb-3">Ingresar tasas (%)</h5>
      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            <th>Banco</th>
            {años.map(año => (
              <th key={año}>{año}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bancos.map(banco => (
            <tr key={banco}>
              <td className="fw-bold align-middle">{banco}</td>
              {años.map(año => (
                <td key={año}>
                  <input
                    type="number"
                    min="0"
                    className="form-control text-center"
                    value={tasas[banco][año]}
                    onKeyDown={e => e.key === '-' && e.preventDefault()}
                    onChange={e => onChange(banco, año, e.target.value)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-outline-danger mt-2" onClick={onClear}>
        Limpiar datos
      </button>
    </div>
  )
}

export default InputTable