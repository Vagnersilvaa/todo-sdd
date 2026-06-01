# Especificação V2 — To-Do List Evoluída

## 1. Objetivo

A segunda versão tem como objetivo melhorar a aplicação de lista de tarefas, deixando a especificação mais detalhada e adicionando novas funcionalidades. Com isso, a implementação fica mais clara e os testes também ficam mais fáceis de criar.

## 2. Funcionalidades da versão 2

- Cadastrar tarefas.
- Listar tarefas.
- Editar tarefas.
- Excluir tarefas.
- Marcar tarefas como concluídas.
- Definir prioridade da tarefa.
- Filtrar tarefas por status.
- Validar campos obrigatórios.
- Persistir os dados localmente usando LocalStorage.

## 3. Requisitos funcionais

### RF01 — Cadastrar tarefa
O sistema deve permitir cadastrar uma tarefa informando o título e a prioridade.

### RF02 — Listar tarefas
O sistema deve mostrar todas as tarefas cadastradas.

### RF03 — Editar tarefa
O sistema deve permitir editar o título de uma tarefa já cadastrada.

### RF04 — Excluir tarefa
O sistema deve permitir excluir uma tarefa da lista.

### RF05 — Marcar tarefa como concluída
O sistema deve permitir que o usuário marque uma tarefa como concluída.

### RF06 — Definir prioridade
O sistema deve permitir escolher a prioridade da tarefa entre baixa, média e alta.

### RF07 — Filtrar tarefas
O sistema deve permitir filtrar as tarefas por todas, pendentes e concluídas.

### RF08 — Validar campos obrigatórios
O sistema deve impedir o cadastro ou edição de tarefas sem título.

### RF09 — Persistir dados localmente
O sistema deve salvar as tarefas no navegador usando LocalStorage.

## 4. Regras de negócio

- O título da tarefa é obrigatório.
- Não pode cadastrar uma tarefa vazia.
- Toda tarefa nova começa como pendente.
- Toda tarefa deve ter uma prioridade.
- As prioridades disponíveis são: baixa, média e alta.
- Uma tarefa pode ser editada, desde que o novo título não fique vazio.
- Uma tarefa pode ser excluída da lista.
- As tarefas devem continuar salvas mesmo depois de atualizar a página.

## 5. Critérios de aceite

- O sistema deve cadastrar uma tarefa válida.
- O sistema deve mostrar uma mensagem de erro ao tentar cadastrar tarefa vazia.
- O sistema deve permitir editar uma tarefa existente.
- O sistema deve permitir excluir uma tarefa.
- O sistema deve permitir marcar uma tarefa como concluída.
- O sistema deve filtrar tarefas pendentes e concluídas.
- O sistema deve salvar as tarefas no LocalStorage.

## 6. Cenários de uso

### Cenário 1 — Cadastro de tarefa
Dado que o usuário está na tela inicial,  
quando ele digita o título da tarefa, escolhe a prioridade e clica em adicionar,  
então a tarefa deve aparecer na lista.

### Cenário 2 — Validação de campo obrigatório
Dado que o usuário não digitou nenhum título,  
quando ele tenta adicionar a tarefa,  
então o sistema deve exibir uma mensagem de erro.

### Cenário 3 — Concluir tarefa
Dado que existe uma tarefa pendente,  
quando o usuário clica em concluir,  
então a tarefa deve aparecer como concluída.

### Cenário 4 — Editar tarefa
Dado que existe uma tarefa cadastrada,  
quando o usuário clica em editar e informa um novo título,  
então a tarefa deve ser atualizada na lista.

### Cenário 5 — Excluir tarefa
Dado que existe uma tarefa cadastrada,  
quando o usuário clica em excluir,  
então a tarefa deve ser removida da lista.

### Cenário 6 — Filtrar tarefas
Dado que existem tarefas pendentes e concluídas,  
quando o usuário escolhe um filtro,  
então o sistema deve mostrar apenas as tarefas correspondentes ao filtro.

### Cenário 7 — Persistência local
Dado que o usuário cadastrou tarefas,  
quando ele atualizar a página,  
então as tarefas devem continuar aparecendo.

## 7. Uso de IA no processo

A IA foi utilizada como apoio para revisar a especificação, sugerir critérios de aceite e ajudar na criação dos testes. A especificação mais detalhada facilitou o uso da IA, porque deixou mais claro o que o sistema deveria fazer.
