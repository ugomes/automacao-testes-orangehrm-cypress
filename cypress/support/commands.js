// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

Cypress.Commands.add('login', (username, password) => {
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="password"]').type(password, { log: false });
  cy.get('button[type="submit"]').click();
});

Cypress.Commands.add('navigateToModule', (moduleName) => {
  cy.get('a').contains(moduleName).click();
});

// Seleciona uma opção em um componente de Dropdown do OrangeHRM (oxd-select)
Cypress.Commands.add('selectOxdOption', (labelName, optionText) => {
  cy.contains('label', labelName)
    .parents('.oxd-input-group')
    .find('.oxd-select-wrapper')
    .click();
  cy.get('.oxd-select-dropdown').contains(optionText).click();
});

// Preenche e seleciona a primeira opção válida de um Autocomplete (oxd-autocomplete)
Cypress.Commands.add('fillOxdAutocomplete', (labelName, textToType) => {
  cy.intercept('GET', '**/api/v2/pim/employees?*').as('getEmployees');
  
  cy.contains('label', labelName)
    .parents('.oxd-input-group')
    .find('input')
    .click({ force: true })
    .clear()
    .type(textToType, { delay: 150 }); // Simula digitação humana cadenciada para acionar handlers do React
  
  // Aguarda a resposta da chamada da API
  cy.wait('@getEmployees', { timeout: 15000 });
  
  // Busca o dropdown especificamente dentro do grupo do campo correspondente
  cy.contains('label', labelName)
    .parents('.oxd-input-group')
    .find('.oxd-autocomplete-dropdown', { timeout: 15000 })
    .should('be.visible');

  // Adiciona um pequeno atraso para o DOM do React estabilizar após carregar os funcionários
  cy.wait(800);

  // Seleciona a primeira opção do dropdown no escopo do campo e clica com force: true
  cy.contains('label', labelName)
    .parents('.oxd-input-group')
    .find('.oxd-autocomplete-option')
    .first()
    .should('exist')
    .click({ force: true });
  
  // Garante que o estado foi atualizado e o campo não ficou vazio ou apenas com a busca inicial
  cy.contains('label', labelName)
    .parents('.oxd-input-group')
    .find('input')
    .should('not.have.value', textToType)
    .and('not.have.value', '');
});

// Valida as notificações temporárias do sistema (oxd-toast)
Cypress.Commands.add('verifyOxdToast', (expectedMessage) => {
  cy.get('.oxd-toast', { timeout: 15000 })
    .should('be.visible')
    .and('contain', expectedMessage);
});
