import { useState } from 'react'
import Formulario from './components/Formulario.jsx'
import TabelaImc from './components/TabelaImc.jsx'

// Faixas da OMS para adultos
export const faixas = [
  { classificacao: 'Abaixo do peso', min: 0, max: 18.5 },
  { classificacao: 'Peso normal', min: 18.5, max: 25 },
  { classificacao: 'Sobrepeso', min: 25, max: 30 },
  { classificacao: 'Obesidade grau I', min: 30, max: 35 },
  { classificacao: 'Obesidade grau II', min: 35, max: 40 },
  { classificacao: 'Obesidade grau III', min: 40, max: Infinity }
]

function calculaImc(altura, peso) {
  // aceita altura em metros (1,75) ou em centímetros (175)
  const metros = altura > 3 ? altura / 100 : altura
  return peso / (metros * metros)
}

export default function App() {
  const [resultado, setResultado] = useState(null)

  function calcular(altura, peso) {
    const imc = calculaImc(altura, peso)
    const faixa = faixas.find((f) => imc >= f.min && imc < f.max)
    setResultado({ imc, classificacao: faixa.classificacao })
  }

  return (
    <main className="container">
      <h1>Calculadora de IMC</h1>
      <p className="subtitulo">Informe sua altura e seu peso para saber seu Índice de Massa Corporal.</p>

      <Formulario onCalcular={calcular} onLimpar={() => setResultado(null)} />

      {resultado && (
        <div className="resultado" role="status">
          <span>Seu IMC é</span>
          <strong>{resultado.imc.toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</strong>
          <span>{resultado.classificacao}</span>
        </div>
      )}

      <TabelaImc faixas={faixas} destaque={resultado?.classificacao} />
    </main>
  )
}
