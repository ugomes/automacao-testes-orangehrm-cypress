/**
 * Gerado por Cypress Author em 05/06/2026.
 * Testes automatizados para o módulo PIM (Product Information Management) do OrangeHRM.
 */

describe('OrangeHRM - Módulo PIM (Gerenciamento de Funcionários)', () => {
  const employeeId = Math.floor(Math.random() * 90000) + 10000; // Gera um ID único de 5 dígitos
  const firstName = 'QA_Automation';
  const lastName = `Tester_${Date.now()}`; // Garante sobrenome único para evitar duplicidade de UI

  beforeEach(() => {
    // Visita a página inicial e realiza o login com as credenciais de demonstração
    cy.visit('/');
    cy.login('Admin', 'admin123');
    
    // Navega até o módulo PIM usando o comando customizado
    cy.navigateToModule('PIM');
  });

  it('deve cadastrar um novo funcionário e buscá-lo com sucesso pelo ID', () => {
    // 1. Navega para a tela de adicionar funcionário
    cy.get('a').contains('Add Employee').click();

    // Valida que estamos na tela de cadastro
    cy.url().should('include', '/pim/addEmployee');
    cy.get('.orangehrm-card-container').should('be.visible');

    // 2. Preenche os dados do novo funcionário
    cy.get('input[name="firstName"]').type(firstName);
    cy.get('input[name="lastName"]').type(lastName);

    // Substitui o ID autogerado pelo nosso ID único para rastreabilidade
    cy.contains('label', 'Employee Id')
      .parents('.oxd-input-group')
      .find('input')
      .clear()
      .type(employeeId.toString());

    // 3. Salva o cadastro
    cy.get('button[type="submit"]').click();

    // 4. Valida redirecionamento para detalhes pessoais do funcionário criado
    cy.url({ timeout: 15000 }).should('include', '/pim/viewPersonalDetails');
    cy.get('.orangehrm-edit-employee-name', { timeout: 15000 })
      .should('be.visible')
      .and('contain', firstName);

    // Edição de Detalhes Pessoais (Nacionalidade, Estado Civil e Gênero) usando comandos customizados
    cy.selectOxdOption('Nationality', 'Brazilian');
    cy.selectOxdOption('Marital Status', 'Single');
    cy.get('.oxd-radio-wrapper').contains('Male').click();

    // Salva o formulário de Detalhes Pessoais (primeiro form)
    cy.get('.oxd-form').first().contains('button', 'Save').click();

    // Valida notificação de sucesso usando comando customizado
    cy.verifyOxdToast('Successfully Updated');

    // 5. Retorna para a lista de funcionários
    cy.get('a').contains('Employee List').click();
    cy.url().should('include', '/pim/viewEmployeeList');

    // 6. Busca o funcionário pelo ID criado
    cy.contains('label', 'Employee Id')
      .parents('.oxd-input-group')
      .find('input')
      .type(employeeId.toString());

    cy.get('button[type="submit"]').click();

    // 7. Valida que o funcionário correto aparece nos resultados da tabela
    cy.get('.oxd-table-card', { timeout: 10000 })
      .should('have.length.at.least', 1)
      .and('contain', employeeId)
      .and('contain', firstName)
      .and('contain', lastName);
  });

  it('deve validar que o sistema exige o preenchimento dos campos obrigatórios no cadastro de funcionário', () => {
    // 1. Navega para a tela de adicionar funcionário
    cy.get('a').contains('Add Employee').click();
    cy.url().should('include', '/pim/addEmployee');

    // 2. Tenta salvar o formulário vazio
    cy.get('button[type="submit"]').click();

    // 3. Valida se as mensagens de erro "Required" aparecem para os campos obrigatórios
    cy.get('input[name="firstName"]')
      .parents('.oxd-input-group')
      .should('contain', 'Required');

    cy.get('input[name="lastName"]')
      .parents('.oxd-input-group')
      .should('contain', 'Required');
  });

  it('deve excluir um funcionário e validar a integridade dos dados no módulo Admin (exclusão em cascata)', () => {
    const cascId = Math.floor(Math.random() * 90000) + 10000;
    const cascFirstName = 'QA_Cascata';
    const cascLastName = `Tester_${Date.now()}`;
    const cascUsername = `user_casc_${Math.floor(Math.random() * 9000) + 1000}`;
    const cascPassword = 'PasswordQA123!';

    // 1. Cadastra o novo funcionário no PIM
    cy.get('a').contains('Add Employee').click();
    cy.get('input[name="firstName"]').type(cascFirstName);
    cy.get('input[name="lastName"]').type(cascLastName);
    cy.contains('label', 'Employee Id')
      .parents('.oxd-input-group')
      .find('input')
      .clear()
      .type(cascId.toString());
    cy.get('button[type="submit"]').click();
    cy.url({ timeout: 15000 }).should('include', '/pim/viewPersonalDetails');

    // 2. Navega para o módulo Admin e cria um System User associado a este funcionário
    cy.navigateToModule('Admin');
    cy.contains('button', 'Add').click();
    cy.url().should('include', '/admin/saveSystemUser');

    cy.selectOxdOption('User Role', 'ESS');
    cy.selectOxdOption('Status', 'Enabled');
    
    // Busca e seleciona o funcionário no autocomplete
    cy.fillOxdAutocomplete('Employee Name', cascFirstName);

    cy.contains('label', 'Username')
      .parents('.oxd-input-group')
      .find('input')
      .type(cascUsername);

    cy.contains('label', 'Password')
      .parents('.oxd-input-group')
      .find('input[type="password"]')
      .first()
      .type(cascPassword);

    cy.contains('label', 'Confirm Password')
      .parents('.oxd-input-group')
      .find('input[type="password"]')
      .type(cascPassword);

    cy.get('button[type="submit"]').click();
    cy.verifyOxdToast('Successfully Saved');
    cy.url({ timeout: 15000 }).should('include', '/admin/viewSystemUsers');

    // 3. Retorna ao módulo PIM para excluir o funcionário
    cy.navigateToModule('PIM');
    cy.get('a').contains('Employee List').click();

    // Intercepta a requisição AJAX de busca de funcionários
    cy.intercept('GET', '**/api/v2/pim/employees?*').as('searchEmployees');

    cy.contains('label', 'Employee Id')
      .parents('.oxd-input-group')
      .find('input')
      .type(cascId.toString());
    cy.get('button[type="submit"]').click();

    // Aguarda a busca concluir para que a tabela seja re-renderizada pelo React de forma estável
    cy.wait('@searchEmployees');

    // Localiza a linha do funcionário na tabela e clica na lixeira de exclusão de forma direta
    cy.contains('.oxd-table-card', cascId.toString())
      .find('.bi-trash')
      .click();

    // Confirma a exclusão
    cy.get('.orangehrm-modal-footer')
      .contains('button', 'Yes, Delete')
      .click();
    cy.verifyOxdToast('Successfully Deleted');

    // 4. Retorna ao módulo Admin e valida que o usuário associado foi removido
    cy.navigateToModule('Admin');
    cy.contains('label', 'Username')
      .parents('.oxd-input-group')
      .find('input')
      .type(cascUsername);
    cy.get('button[type="submit"]').click();

    // Garante que o registro do usuário não existe mais (deletado em cascata pela remoção do funcionário)
    cy.get('.oxd-table-card').should('not.exist');
  });
});
