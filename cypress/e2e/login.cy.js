describe('OrangeHRM Login Spec', () => {
  beforeEach(() => {
    // A baseUrl já está configurada como 'https://opensource-demo.orangehrmlive.com' no cypress.config.js
    cy.visit('/');
  });

  it('deve exibir a tela de login corretamente', () => {
    cy.get('.orangehrm-login-title').should('be.visible').and('have.text', 'Login');
    cy.get('input[name="username"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible').and('contain', 'Login');
  });

  it('deve realizar o login com sucesso com credenciais válidas', () => {
    // Utilizando o comando customizado cy.login definido no cypress/support/commands.js
    cy.login('Admin', 'admin123');

    // Validações pós-login
    cy.url().should('include', '/dashboard/index');
    cy.get('.oxd-topbar-header-title').should('be.visible').and('contain', 'Dashboard');
  });

  it('deve exibir mensagem de erro com credenciais inválidas', () => {
    cy.login('UsuarioInvalido', 'senhaIncorreta');

    // Valida mensagem de alerta de erro
    cy.get('.oxd-alert').should('be.visible').and('contain', 'Invalid credentials');
  });

  it('deve realizar o logout com sucesso a partir do dashboard', () => {
    // Realiza o login inicial
    cy.login('Admin', 'admin123');
    cy.url().should('include', '/dashboard/index');

    // Clica no menu do usuário no cabeçalho superior
    cy.get('.oxd-userdropdown-tab').click();

    // Seleciona a opção "Logout" no dropdown de perfil
    cy.get('a').contains('Logout').click();

    // Valida que foi redirecionado para a tela de login
    cy.url().should('include', '/auth/login');
    cy.get('.orangehrm-login-title').should('be.visible').and('have.text', 'Login');
  });
});
