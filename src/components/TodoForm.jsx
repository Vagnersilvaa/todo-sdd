import { useState } from 'react';

function TodoForm({ aoAdicionar }) {
  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState('media');

  function enviarFormulario(event) {
    event.preventDefault();
    aoAdicionar(titulo, prioridade);
    setTitulo('');
    setPrioridade('media');
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <input
        data-cy="input-tarefa"
        type="text"
        placeholder="Digite uma tarefa"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <select
        data-cy="select-prioridade"
        value={prioridade}
        onChange={(e) => setPrioridade(e.target.value)}
      >
        <option value="baixa">Baixa</option>
        <option value="media">Média</option>
        <option value="alta">Alta</option>
      </select>

      <button data-cy="btn-adicionar" type="submit">Adicionar</button>
    </form>
  );
}

export default TodoForm;
