/**
 * Testes automatizados para o módulo Recruitment (Processo Seletivo) do OrangeHRM.
 */

describe('OrangeHRM - Módulo Recruitment (Processo Seletivo)', () => {
  const timestamp = Date.now();
  const vacancyName = `QA_Vacancy_E2E_${timestamp}`;
  const candidateFirstName = 'Candidate_QA';
  const candidateLastName = `Tester_${timestamp}`;
  const candidateEmail = `candidate_qa_${timestamp}@example.com`;

  beforeEach(() => {
    // Visita a página inicial e realiza o login com as credenciais de demonstração
    cy.visit('/');
    cy.login('Admin', 'admin123');
    
    // Navega até o módulo Recruitment usando o comando customizado
    cy.navigateToModule('Recruitment');
  });

  it('deve criar uma vaga, registrar um candidato para ela e promovê-lo a Shortlisted com sucesso', () => {
    // 1. Criação da Vaga de Emprego (Vacancy)
    // Acessa a aba Vacancies no menu superior
    cy.get('.oxd-topbar-body-nav-tab').contains('Vacancies').click();
    cy.contains('button', 'Add').click();
    cy.url().should('include', '/recruitment/addJobVacancy');

    // Preenche os dados da vaga
    cy.contains('label', 'Vacancy Name')
      .parents('.oxd-input-group')
      .find('input')
      .type(vacancyName);

    // Seleciona o cargo no dropdown usando comando customizado
    cy.selectOxdOption('Job Title', 'Software Engineer');

    // Associa um gestor (Hiring Manager) usando autocomplete genérico
    cy.fillOxdAutocomplete('Hiring Manager', 'a');

    // Intercepta a requisição de salvamento da vaga
    cy.intercept('POST', '**/api/v2/recruitment/vacancies').as('saveVacancy');

    // Salva a vaga
    cy.get('button[type="submit"]').click();
    
    // Aguarda a finalização da requisição
    cy.wait('@saveVacancy');
    cy.url().should('include', '/recruitment/addJobVacancy'); // URL de edição da vaga criada (redirecionamento)

    // 2. Cadastro de Candidato para a Vaga criada
    // Acessa a aba Candidates no menu superior
    cy.get('.oxd-topbar-body-nav-tab').contains('Candidates').click();
    cy.contains('button', 'Add').click();
    cy.url().should('include', '/recruitment/addCandidate');

    // Preenche o formulário do candidato
    cy.get('input[name="firstName"]').type(candidateFirstName);
    cy.get('input[name="lastName"]').type(candidateLastName);
    
    // Localiza o campo de input de Email dentro do grupo de input correspondente
    cy.contains('label', 'Email')
      .parents('.oxd-input-group')
      .find('input')
      .type(candidateEmail);

    // Seleciona a vaga recém-criada no dropdown usando comando customizado
    cy.selectOxdOption('Vacancy', vacancyName);

    // Intercepta a requisição de salvamento do candidato
    cy.intercept('POST', '**/api/v2/recruitment/candidates').as('saveCandidate');

    // Salva o candidato
    cy.get('button[type="submit"]').click();

    // Aguarda a finalização da requisição
    cy.wait('@saveCandidate');
    cy.url({ timeout: 15000 }).should('include', '/recruitment/addCandidate'); // URL do candidato cadastrado (redirecionamento)

    // 3. Transição de Status do Candidato (Application Initiated -> Shortlisted)
    // Valida que o candidato foi salvo e clica no botão "Shortlist"
    cy.contains('button', 'Shortlist').should('be.visible').click();

    // Na tela de Shortlist Candidate, clica em Save para confirmar a transição
    cy.get('button[type="submit"]').click();
    cy.verifyOxdToast('Successfully Updated');

    // Valida que o status do candidato agora é "Shortlisted" na tela
    cy.contains('Status: Shortlisted', { timeout: 10000 }).should('be.visible');
  });
});
