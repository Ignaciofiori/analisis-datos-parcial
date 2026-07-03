export function calcularPromedio(tasas) {
  let suma = 0
  for (let i = 0; i < tasas.length; i++) {
    suma = suma + tasas[i]
  }
  return suma / tasas.length
}

export function calcularRendimiento(capital, tasaAnual, n) {
  let monto = capital
  const tasaPorPeriodo = tasaAnual / 100 / n
  for (let i = 1; i <= n; i++) {
    monto = monto * (1 + tasaPorPeriodo)
  }
  return monto
}