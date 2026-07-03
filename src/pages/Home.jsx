import { useState, useMemo } from 'react'
import InputTable from '../components/InputTable'
import ResultsTable from '../components/ResultsTable'
import Recommendation from '../components/Recommendation'
import { calcularPromedio, calcularRendimiento } from '../utils/calculos'

const CAPITAL = 850000
const BANCOS = ['Nación', 'Provincia', 'Hipotecario']
const AÑOS = [2023, 2024, 2025]

const estadoInicial = {
  'Nación':      { 2023: '', 2024: '', 2025: '' },
  'Provincia':   { 2023: '', 2024: '', 2025: '' },
  'Hipotecario': { 2023: '', 2024: '', 2025: '' }
}

function Home() {
  const [tasas, setTasas] = useState(estadoInicial)

  function handleChange(banco, año, valor) {
    setTasas({
      ...tasas,
      [banco]: {
        ...tasas[banco],
        [año]: valor
      }
    })
  }

  function handleClear() {
    setTasas(estadoInicial)
  }

  const promedios = useMemo(() => {
    const resultado = {}
    for (let i = 0; i < BANCOS.length; i++) {
      const banco = BANCOS[i]
      const valores = AÑOS.map(año => parseFloat(tasas[banco][año]) || 0)
      resultado[banco] = calcularPromedio(valores)
    }
    return resultado
  }, [tasas])

  const resultados = useMemo(() => {
    const resultado = {}
    for (let i = 0; i < BANCOS.length; i++) {
      const banco = BANCOS[i]
      resultado[banco] = {
        anual:       calcularRendimiento(CAPITAL, promedios[banco], 1),
        trimestral:  calcularRendimiento(CAPITAL, promedios[banco], 4),
        mensual:     calcularRendimiento(CAPITAL, promedios[banco], 12)
      }
    }
    return resultado
  }, [promedios])

  const mejor = useMemo(() => {
    let mejorOpcion = null
    for (let i = 0; i < BANCOS.length; i++) {
      const banco = BANCOS[i]
      const modalidades = [
        { modalidad: 'Anual',       monto: resultados[banco].anual },
        { modalidad: 'Trimestral',  monto: resultados[banco].trimestral },
        { modalidad: 'Mensual',     monto: resultados[banco].mensual }
      ]
      for (let j = 0; j < modalidades.length; j++) {
        if (!mejorOpcion || modalidades[j].monto > mejorOpcion.monto) {
          mejorOpcion = { banco, ...modalidades[j] }
        }
      }
    }
    return mejorOpcion
  }, [resultados])

  return (
    <div className="container py-5">
      <h1 className="text-center mb-2">Calculadora de Plazos Fijos</h1>
      <p className="text-center text-muted mb-5">
        Ingresá las tasas históricas de cada banco y encontrá la mejor opción de inversión.
      </p>
      <InputTable tasas={tasas} onChange={handleChange} onClear={handleClear} />
      <ResultsTable promedios={promedios} resultados={resultados} />
      <Recommendation mejor={mejor} />
    </div>
  )
}

export default Home