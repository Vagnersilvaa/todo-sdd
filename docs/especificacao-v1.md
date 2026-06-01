# Especificação V1 — To-Do List

## 1. Objetivo

O objetivo da primeira versão é criar uma aplicação simples de lista de tarefas. A ideia inicial é ter apenas o básico funcionando, para depois melhorar o projeto com uma especificação mais completa.

## 2. Funcionalidades da versão 1

- Cadastrar tarefas.
- Listar tarefas cadastradas.
- Marcar tarefas como concluídas.

## 3. Requisitos funcionais

### RF01 — Cadastrar tarefa
O sistema deve permitir que o usuário cadastre uma nova tarefa informando um título.

### RF02 — Listar tarefas
O sistema deve exibir as tarefas cadastradas em uma lista.

### RF03 — Marcar tarefa como concluída
O sistema deve permitir que o usuário marque uma tarefa como concluída.

## 4. Regras de negócio

- Toda tarefa deve possuir um título.
- Ao ser criada, a tarefa começa como pendente.
- Uma tarefa pode ser alterada de pendente para concluída.

## 5. Critérios de aceite

- Ao digitar uma tarefa e clicar em adicionar, ela deve aparecer na lista.
- Ao criar uma tarefa, ela deve iniciar com status pendente.
- Ao clicar em concluir, a tarefa deve mudar seu status para concluída.

## 6. Observação sobre SDD

Nesta primeira etapa, a especificação foi feita de forma mais simples. Ela ajudou a entender o que precisava ser implementado, mas ainda deixou algumas decisões em aberto, como edição, exclusão, filtros e persistência dos dados.
