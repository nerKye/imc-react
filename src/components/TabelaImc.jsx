const formata = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1 })

function intervalo({ min, max }) {
  if (min === 0) return `Menor que ${formata(max)}`
  if (max === Infinity) return `${formata(min)} ou mais`
  return `${formata(min)} a ${formata(max - 0.1)}`
}

export default function TabelaImc({ faixas, destaque }) {
  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>IMC</th>
          <th>Classificação</th>
        </tr>
      </thead>
      <tbody>
        {faixas.map((faixa) => (
          <tr key={faixa.classificacao} className={faixa.classificacao === destaque ? 'ativa' : ''}>
            <td>{intervalo(faixa)}</td>
            <td>{faixa.classificacao}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
