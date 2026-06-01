import TodoItem from './TodoItem.jsx';

function TodoList({ tarefas, aoConcluir, aoExcluir, aoEditar }) {
  if (tarefas.length === 0) {
    return <p className="vazio">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="lista">
      {tarefas.map((tarefa) => (
        <TodoItem
          key={tarefa.id}
          tarefa={tarefa}
          aoConcluir={aoConcluir}
          aoExcluir={aoExcluir}
          aoEditar={aoEditar}
        />
      ))}
    </ul>
  );
}

export default TodoList;
