const STORAGE_KEY = 'todo-sdd-tarefas';

export function criarTarefa(titulo, prioridade = 'media') {
  if (!titulo || titulo.trim() === '') {
    throw new Error('O título da tarefa é obrigatório.');
  }

  return {
    id: Date.now(),
    titulo: titulo.trim(),
    concluida: false,
    prioridade
  };
}

export function filtrarTarefas(tarefas, filtro) {
  if (filtro === 'pendentes') {
    return tarefas.filter((tarefa) => !tarefa.concluida);
  }

  if (filtro === 'concluidas') {
    return tarefas.filter((tarefa) => tarefa.concluida);
  }

  return tarefas;
}

export function salvarTarefas(tarefas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

export function carregarTarefas() {
  const dados = localStorage.getItem(STORAGE_KEY);
  return dados ? JSON.parse(dados) : [];
}
