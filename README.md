# cardPers · PL03

Cartão pessoal em React, feito nas aulas de **Programação Web Avançada para Front-End** (PWAFE), ISTEC Porto, 2026/2027.

Nesta prática (PL03 · Estado, eventos e formulários) a lista de projectos deixa de estar fixa no ficheiro e passa a ser gerida pelo utilizador.

**Autora:** Daniane Souza · Desenvolvimento de Software, 2.º ano  
**Docente:** Mário Amorim

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router

## Funcionalidades

- Lista de projectos guardada em `useState`
- Botão para alternar entre **Concluído** e **Em curso**
- Botão para **remover** um projecto
- Formulário para **acrescentar** um projecto, com validação do nome vazio
- Filtro por estado (Todos, Concluídos, Em curso) e pesquisa por nome, a funcionar em conjunto
- Contadores no título (visíveis, total e concluídos), calculados a partir da lista

## Páginas

| Rota | Página |
|------|--------|
| `/` | Cartão de perfil |
| `/perfil` | Perfil com a lista de projectos |
| `/detalhes` | Sobre mim e contactos |
| `/contador` | Contador com `useState` |

## Como correr

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
```

## Entrega

- Ramo: `pl03`
- [`respostas.md`](respostas.md): tabela do exercício 5 e resposta do exercício 2
- [`AI_USAGE.md`](AI_USAGE.md): registo do uso de IA
