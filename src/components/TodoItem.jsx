import { useState } from 'react';

function TodoItem({ tarefa, aoConcluir, aoExcluir, aoEditar }) {
  const [editando, setEditando] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState(tarefa.titulo);

  function salvarEdicao() {
    aoEditar(tarefa.id, novoTitulo);
    setEditando(false);
  }

  return (
    <li className={tarefa.concluida ? 'item concluida' : 'item'}>
      {editando ? (
        <div className="edicao">
          <input
            data-cy="input-edicao"
            value={novoTitulo}
            onChange={(e) => setNovoTitulo(e.target.value)}
          />
          <button data-cy="btn-salvar-edicao" onClick={salvarEdicao}>Salvar</button>
        </div>
      ) : (
        <>
          <div>
            <strong>{tarefa.titulo}</strong>
            <span>Prioridade: {tarefa.prioridade}</span>
            <span>Status: {tarefa.concluida ? 'Concluída' : 'Pendente'}</span>
          </div>

          <div className="acoes">
            <button data-cy="btn-concluir" onClick={() => aoConcluir(tarefa.id)}>Concluir</button>
            <button data-cy="btn-editar" onClick={() => setEditando(true)}>Editar</button>
            <button data-cy="btn-excluir" onClick={() => aoExcluir(tarefa.id)}>Excluir</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
