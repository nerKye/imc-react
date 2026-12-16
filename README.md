# Calculadora de IMC em React

Exercício do curso Full Stack Designer (EBAC).

Um formulário com altura e peso. Ao calcular, mostra o IMC e destaca a classificação na tabela (faixas da OMS para adultos).

**Ver funcionando:** https://nerkye.github.io/imc-react/

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/App.jsx`: guarda o resultado no estado e faz o cálculo
- `src/components/Formulario.jsx`: campos de altura e peso, com validação
- `src/components/TabelaImc.jsx`: tabela de classificação, com a linha do resultado em destaque

A altura pode ser digitada em metros (1,75) ou em centímetros (175).
