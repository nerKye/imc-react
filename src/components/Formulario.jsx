import { useState } from 'react'

// troca vírgula por ponto para aceitar "1,75"
const paraNumero = (valor) => parseFloat(String(valor).replace(',', '.'))

export default function Formulario({ onCalcular, onLimpar }) {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [erro, setErro] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    const a = paraNumero(altura)
    const p = paraNumero(peso)

    if (!a || !p || a <= 0 || p <= 0) {
      setErro('Preencha altura e peso com números maiores que zero.')
      onLimpar()
      return
    }
    if (a > 250 || (a > 3 && a < 50)) {
      setErro('Confira a altura: use metros (1,75) ou centímetros (175).')
      onLimpar()
      return
    }

    setErro('')
    onCalcular(a, p)
  }

  function limpar() {
    setAltura('')
    setPeso('')
    setErro('')
    onLimpar()
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <label>
        Altura
        <input
          type="text"
          inputMode="decimal"
          placeholder="Ex.: 1,75"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />
      </label>
      <label>
        Peso (kg)
        <input
          type="text"
          inputMode="decimal"
          placeholder="Ex.: 70"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />
      </label>

      {erro && <p className="erro">{erro}</p>}

      <div className="botoes">
        <button type="submit">Calcular</button>
        <button type="button" className="secundario" onClick={limpar}>Limpar</button>
      </div>
    </form>
  )
}
