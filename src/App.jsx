import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import { criarTarefa, filtrarTarefas, salvarTarefas, carregarTarefas } from './services/todoService.js';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [erro, setErro] = useState('');
  const [filtro, setFiltro] = useState('todas');

  useEffect(() => {
    setTarefas(carregarTarefas());
  }, []);

  useEffect(() => {
    salvarTarefas(tarefas);
  }, [tarefas]);

  function adicionarTarefa(titulo, prioridade) {
    try {
      const novaTarefa = criarTarefa(titulo, prioridade);
      setTarefas([...tarefas, novaTarefa]);
      setErro('');
    } catch (error) {
      setErro(error.message);
    }
  }

  function concluirTarefa(id) {
    const listaAtualizada = tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: true } : tarefa
    );
    setTarefas(listaAtualizada);
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  }

  function editarTarefa(id, novoTitulo) {
    if (!novoTitulo || novoTitulo.trim() === '') {
      setErro('O título da tarefa é obrigatório.');
      return;
    }

    const listaAtualizada = tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, titulo: novoTitulo.trim() } : tarefa
    );

    setTarefas(listaAtualizada);
    setErro('');
  }

  const tarefasFiltradas = filtrarTarefas(tarefas, filtro);

  return (
    <main className="container">
      <section className="card">
        <h1>To-Do List com SDD</h1>
        <p className="subtitulo">Projeto simples de lista de tarefas usando especificação antes do código.</p>

        <TodoForm aoAdicionar={adicionarTarefa} />

        {erro && <p data-cy="mensagem-erro" className="erro">{erro}</p>}

        <div className="filtros">
          <button data-cy="filtro-todas" onClick={() => setFiltro('todas')}>Todas</button>
          <button data-cy="filtro-pendentes" onClick={() => setFiltro('pendentes')}>Pendentes</button>
          <button data-cy="filtro-concluidas" onClick={() => setFiltro('concluidas')}>Concluídas</button>
        </div>

        <TodoList
          tarefas={tarefasFiltradas}
          aoConcluir={concluirTarefa}
          aoExcluir={excluirTarefa}
          aoEditar={editarTarefa}
        />
      </section>
    </main>
  );
}

export default App;
