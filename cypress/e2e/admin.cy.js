/**
 * Gerado por Cypress Author em 05/06/2026.
 * Testes automatizados para o módulo Admin (System Users) do OrangeHRM.
 */

describe('OrangeHRM - Módulo Admin (Gerenciamento de Acesso)', () => {
  const username = `user_qa_${Math.floor(Math.random() * 9000) + 1000}`; // Username dinâmico
  const password = 'PasswordQA123!';

  beforeEach(() => {
    // Visita a página inicial e realiza o login com as credenciais de demonstração
    cy.visit('/');
    cy.login('Admin', 'admin123');
    
    // Navega até o módulo Admin usando o comando customizado
    cy.navigateToModule('Admin');
  });

  it('deve criar um novo usuário de sistema e depois excluí-lo com sucesso', () => {
    // 1. Navega para a tela de adicionar usuário
    cy.contains('button', 'Add').click();
    cy.url().should('include', '/admin/saveSystemUser');

    // 2. Preenche o formulário de cadastro de usuário usando comandos customizados
    cy.selectOxdOption('User Role', 'ESS');
    cy.selectOxdOption('Status', 'Enabled');
    cy.fillOxdAutocomplete('Employee Name', 'a');

    // Preenche o Username dinâmico
    cy.contains('label', 'Username')
      .parents('.oxd-input-group')
      .find('input')
      .type(username);

    // Preenche a Senha e Confirmação
    cy.contains('label', 'Password')
      .parents('.oxd-input-group')
      .find('input[type="password"]')
      .first()
      .type(password);

    cy.contains('label', 'Confirm Password')
      .parents('.oxd-input-group')
      .find('input[type="password"]')
      .type(password);

    // 3. Salva o cadastro do novo usuário
    cy.get('button[type="submit"]').click();

    // Valida notificação de sucesso primeiro usando comando customizado (antes do redirecionamento completo)
    cy.verifyOxdToast('Successfully Saved');

    // Valida redirecionamento de sucesso para a tela de listagem de usuários
    cy.url({ timeout: 15000 }).should('include', '/admin/viewSystemUsers');

    // Efetua logout do administrador
    cy.get('.oxd-userdropdown-tab', { timeout: 15000 }).should('be.visible').click();
    cy.get('.oxd-userdropdown-link').contains('Logout').click();

    // Faz login com o novo usuário cadastrado (role ESS)
    cy.login(username, password);
    cy.url().should('include', '/dashboard/index');

    // Valida restrições na interface: o menu lateral não deve exibir a opção "Admin"
    cy.get('.oxd-sidepanel').should('be.visible');
    cy.get('a').contains('Admin').should('not.exist');

    // Efetua logout do novo usuário
    cy.get('.oxd-userdropdown-tab', { timeout: 15000 }).should('be.visible').click();
    cy.get('.oxd-userdropdown-link').contains('Logout').click();

    // Loga de volta como Admin principal
    cy.login('Admin', 'admin123');
    cy.navigateToModule('Admin');

    // 5. Busca o usuário recém-criado na listagem
    cy.contains('label', 'Username')
      .parents('.oxd-input-group')
      .find('input')
      .type(username);

    cy.get('button[type="submit"]').click();

    // Garante que o registro aparece na tabela
    cy.get('.oxd-table-card', { timeout: 10000 })
      .should('have.length.at.least', 1)
      .and('contain', username);

    // 6. Exclui o usuário criado
    // Localiza a linha do usuário e clica na lixeira de ações correspondente
    cy.get('.oxd-table-card')
      .contains(username)
      .parents('.oxd-table-card')
      .find('.bi-trash')
      .click();

    // Confirma a deleção na modal popup
    cy.get('.orangehrm-modal-footer')
      .contains('button', 'Yes, Delete')
      .click();

    // Valida notificação de sucesso da deleção usando comando customizado
    cy.verifyOxdToast('Successfully Deleted');

    // 7. Confirma que o usuário não existe mais na busca
    cy.get('button[type="submit"]').click();
    cy.get('.oxd-table-card').should('not.exist');
  });

  it('deve validar que o sistema exige o preenchimento de todos os campos obrigatórios', () => {
    // 1. Navega para a tela de adicionar usuário
    cy.contains('button', 'Add').click();
    cy.url().should('include', '/admin/saveSystemUser');

    // 2. Clica em salvar sem preencher nada
    cy.get('button[type="submit"]').click();

    // 3. Valida que as mensagens de erro de obrigatoriedade aparecem para os campos
    cy.contains('label', 'User Role')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.contains('label', 'Employee Name')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.contains('label', 'Status')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.contains('label', 'Username')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.contains('label', 'Password')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.contains('label', 'Confirm Password')
      .parents('.oxd-input-group')
      .should('contain', 'Passwords do not match');
  });
});
