import { describe, expect, it } from 'vitest';
import { criarTarefa, filtrarTarefas } from '../services/todoService.js';

describe('Regras de negócio da To-Do List', () => {
  it('deve criar uma tarefa pendente com prioridade informada', () => {
    const tarefa = criarTarefa('Estudar para P2', 'alta');

    expect(tarefa.titulo).toBe('Estudar para P2');
    expect(tarefa.prioridade).toBe('alta');
    expect(tarefa.concluida).toBe(false);
  });

  it('não deve criar tarefa sem título', () => {
    expect(() => criarTarefa('', 'media')).toThrow('O título da tarefa é obrigatório.');
  });

  it('deve filtrar tarefas pendentes', () => {
    const tarefas = [
      { id: 1, titulo: 'Tarefa 1', concluida: false },
      { id: 2, titulo: 'Tarefa 2', concluida: true }
    ];

    const resultado = filtrarTarefas(tarefas, 'pendentes');

    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('Tarefa 1');
  });

  it('deve filtrar tarefas concluídas', () => {
    const tarefas = [
      { id: 1, titulo: 'Tarefa 1', concluida: false },
      { id: 2, titulo: 'Tarefa 2', concluida: true }
    ];

    const resultado = filtrarTarefas(tarefas, 'concluidas');

    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('Tarefa 2');
  });
});
