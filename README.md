# Projeto To-Do com SDD

## 1. Descrição do projeto

Este projeto é uma aplicação de lista de tarefas, também chamada de To-Do List, desenvolvida para a atividade de **Spec Driven Development (SDD)**.

A ideia do trabalho foi começar com uma especificação simples e depois evoluir essa especificação com mais detalhes, mostrando como isso ajuda no desenvolvimento, nos testes e também no uso de IA.

O sistema permite cadastrar tarefas, listar, concluir, editar, excluir, definir prioridade, filtrar por status e salvar os dados localmente no navegador.

## 2. Tecnologias utilizadas

- React
- Vite
- JavaScript
- CSS
- Vitest
- Cypress
- LocalStorage
- ChatGPT como apoio no processo de IA

## 3. Funcionalidades

### Versão 1

- Cadastrar tarefas.
- Listar tarefas.
- Marcar tarefas como concluídas.

### Versão 2

- Editar tarefas.
- Excluir tarefas.
- Definir prioridade.
- Filtrar tarefas por status.
- Validar campos obrigatórios.
- Persistir os dados localmente usando LocalStorage.

## 4. Estrutura do projeto

```txt
todo-sdd/
├─ docs/
│  ├─ especificacao-v1.md
│  └─ especificacao-v2.md
├─ src/
│  ├─ components/
│  ├─ services/
│  ├─ styles/
│  ├─ __tests__/
│  ├─ App.jsx
│  └─ main.jsx
├─ cypress/
│  └─ e2e/
├─ README.md
└─ package.json
```

## 5. Como executar o projeto

Primeiro, instale as dependências:

```bash
npm install
```

Depois, execute o projeto:

```bash
npm run dev
```

O projeto normalmente irá abrir no endereço:

```txt
http://localhost:5173
```

## 6. Como executar os testes unitários

Para rodar os testes unitários com Vitest:

```bash
npm run test
```

Ou, para rodar uma única vez:

```bash
npm run test:run
```

## 7. Como executar os testes E2E com Cypress

Primeiro deixe o projeto rodando:

```bash
npm run dev
```

Depois, em outro terminal, execute:

```bash
npm run cypress:open
```

Também é possível rodar pelo terminal:

```bash
npm run cypress:run
```

## 8. Testes implementados

### Testes unitários

Foram criados testes para validar as principais regras de negócio:

- Criar tarefa com título e prioridade.
- Impedir tarefa sem título.
- Filtrar tarefas pendentes.
- Filtrar tarefas concluídas.

### Testes E2E

Foram criados testes com Cypress simulando o uso real da aplicação:

- Cadastrar tarefa.
- Validar erro ao cadastrar tarefa vazia.
- Marcar tarefa como concluída.
- Editar tarefa.
- Excluir tarefa.

## 9. Uso de IA no desenvolvimento

Durante o desenvolvimento, foi utilizada uma ferramenta de IA para auxiliar em algumas partes do projeto, principalmente no refinamento da especificação, organização dos critérios de aceite e criação dos cenários de teste.

A IA também ajudou a transformar os requisitos em uma estrutura de código mais organizada, separando componentes, serviços e testes.

## 10. Reflexão sobre a evolução da especificação

A evolução da especificação impactou bastante o desenvolvimento do projeto. Na primeira versão, a especificação era simples e servia mais para entender a ideia principal do sistema. Com ela, foi possível criar uma aplicação básica, com cadastro, listagem e conclusão de tarefas.

Na segunda versão, a especificação ficou mais completa, com regras de negócio, critérios de aceite e cenários de uso. Isso facilitou a implementação das novas funcionalidades, como editar, excluir, filtrar e salvar os dados localmente.

Também foi possível perceber que, quando a especificação está mais clara, a IA consegue ajudar melhor. Na especificação simples, algumas coisas ficam abertas e precisam ser decididas durante o código. Já com uma especificação mais detalhada, a IA consegue sugerir soluções mais próximas do que o projeto realmente precisa.

Com isso, o SDD mostrou que uma boa especificação melhora a qualidade do desenvolvimento, dos testes e até das respostas geradas por ferramentas de inteligência artificial.

## 11. Observação final

Este projeto foi desenvolvido com uma estrutura simples, pensando em uma entrega acadêmica. A ideia não foi fazer um sistema muito avançado, mas sim demonstrar o uso de especificação, evolução de requisitos, testes e apoio de IA no desenvolvimento.
