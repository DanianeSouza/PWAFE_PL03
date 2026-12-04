# PL03 · Respostas

**Daniane Souza** · DS · PWAFE 2026/27

## Exercício 2 · Porque é que `lista[0].concluido = true` seguido de `setLista(lista)` não funciona?

Porque altera o array que já está em estado em vez de criar um novo: como `lista` continua a ser o mesmo objecto, o React compara o antigo com o novo, não vê diferença e não redesenha o componente.

## Exercício 5 · Quatro erros, dois silenciosos

| # | Linha | Onde aparece (build, consola ou lado nenhum) | Correcção |
|---|-------|----------------------------------------------|-----------|
| 1 | `lista.push(...)` + `setLista(lista)` (linhas 10–11) | **Lado nenhum.** O array é o mesmo objecto, por isso o React não redesenha e o "N projetos" não muda. | `setLista([...lista, { id: 99, nome, descricao: '', tecnologias: [], concluido: false }])` |
| 2 | `function adicionar(evento)` sem `preventDefault` (linha 9) | **Lado nenhum** (em execução). Ao submeter, o browser recarrega a página e o estado perde-se. O build só diz, de forma indirecta, `TS6133: 'evento' is declared but its value is never read`. | Primeira linha da função: `evento.preventDefault()` |
| 3 | `onClick={setContador(contador + 1)}` (linha 16) | **Build:** `TS2322: Type 'void' is not assignable to type 'MouseEventHandler<HTMLButtonElement> \| undefined'`. **Consola:** `Too many re-renders. React limits the number of renders to prevent an infinite loop.` | Passar a função, não a chamada: `onClick={() => setContador(contador + 1)}` |
| 4 | `<input type="text" value={nome} />` (linha 18) | **Consola:** `You provided a 'value' prop to a form field without an 'onChange' handler. This will render a read-only field.` O campo não deixa escrever. (O build também avisa `TS6133: 'setNome' is declared but its value is never read`.) | `<input type="text" value={nome} onChange={(evento) => setNome(evento.target.value)} />` |

Os dois erros silenciosos são o 1 e o 2: não dão mensagem, só se descobrem porque algo que devia mudar no ecrã não muda.

### Código corrigido

```tsx
function adicionar(evento: React.FormEvent) {
  evento.preventDefault()
  setLista([...lista, { id: 99, nome, descricao: '', tecnologias: [], concluido: false }])
}

<button onClick={() => setContador(contador + 1)}>Contar: {contador}</button>
<form onSubmit={adicionar}>
  <input type="text" value={nome} onChange={(evento) => setNome(evento.target.value)} />
  <button type="submit">Adicionar</button>
</form>
```

O ficheiro `src/Erros.tsx` foi apagado depois de corrigido, como pede o enunciado.
