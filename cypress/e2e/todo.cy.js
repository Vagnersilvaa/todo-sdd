describe('Fluxo principal da To-Do List', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.clearLocalStorage();
  });

  it('deve cadastrar uma tarefa', () => {
    cy.get('[data-cy="input-tarefa"]').type('Estudar SDD');
    cy.get('[data-cy="select-prioridade"]').select('alta');
    cy.get('[data-cy="btn-adicionar"]').click();

    cy.contains('Estudar SDD').should('be.visible');
    cy.contains('Prioridade: alta').should('be.visible');
  });

  it('deve exibir erro ao tentar cadastrar tarefa vazia', () => {
    cy.get('[data-cy="btn-adicionar"]').click();
    cy.get('[data-cy="mensagem-erro"]').should('contain', 'O título da tarefa é obrigatório.');
  });

  it('deve marcar uma tarefa como concluída', () => {
    cy.get('[data-cy="input-tarefa"]').type('Fazer testes');
    cy.get('[data-cy="btn-adicionar"]').click();
    cy.get('[data-cy="btn-concluir"]').click();

    cy.contains('Status: Concluída').should('be.visible');
  });

  it('deve editar uma tarefa', () => {
    cy.get('[data-cy="input-tarefa"]').type('Tarefa antiga');
    cy.get('[data-cy="btn-adicionar"]').click();
    cy.get('[data-cy="btn-editar"]').click();
    cy.get('[data-cy="input-edicao"]').clear().type('Tarefa editada');
    cy.get('[data-cy="btn-salvar-edicao"]').click();

    cy.contains('Tarefa editada').should('be.visible');
  });

  it('deve excluir uma tarefa', () => {
    cy.get('[data-cy="input-tarefa"]').type('Tarefa para excluir');
    cy.get('[data-cy="btn-adicionar"]').click();
    cy.get('[data-cy="btn-excluir"]').click();

    cy.contains('Tarefa para excluir').should('not.exist');
  });
});
