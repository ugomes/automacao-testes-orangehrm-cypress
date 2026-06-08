# Projeto de Testes E2E Automatizados - OrangeHRM

Este repositório contém a suíte de testes E2E automatizados desenvolvidos com **Cypress** para a plataforma **OrangeHRM** (ambiente de demonstração: `https://opensource-demo.orangehrmlive.com`).

Os testes cobrem os fluxos críticos de negócio do sistema por meio da interface gráfica, garantindo a integridade da aplicação.

---

## 🛠️ Tecnologias e Dependências

* **Node.js** (Ambiente de execução)
* **Cypress v15.16.0** (Framework de testes de ponta a ponta)
* **JavaScript (ES6+)** (Linguagem de script)

---

## 📂 Estrutura do Projeto

A organização dos arquivos no projeto segue as melhores práticas do Cypress:

```
testorangeHRM/
├── cypress/
│   ├── e2e/                     # Especificações de teste (.cy.js)
│   │   ├── admin.cy.js          # Fluxos do módulo Admin (System Users)
│   │   ├── login.cy.js          # Fluxos de Autenticação (Login e Logout)
│   │   ├── pim.cy.js            # Fluxos do módulo PIM (Funcionários)
│   │   └── recruitment.cy.js    # Fluxos de Recrutamento (Vagas/Candidatos)
│   ├── support/                 # Arquivos de suporte e configurações locais
│   │   ├── commands.js          # Comandos customizados (Custom Commands)
│   │   └── e2e.js               # Configurações globais e hooks do Cypress
├── skills/                      # Diretrizes de IA traduzidas em Português
├── cypress.config.js            # Arquivo de configuração global do Cypress
├── package.json                 # Gerenciador de dependências e scripts do projeto
└── README.md                    # Documentação principal do projeto
```

---

## 🤖 Skills de IA Customizadas (Custom AI Skills)

Este repositório está equipado com **Custom Skills** (localizadas no diretório [`skills/`](file:///d:/Estudo_QA/testorangeHRM/skills)) projetadas para guiar assistentes de IA no desenvolvimento de testes Cypress robustos e alinhados às melhores práticas do projeto:

*   **[`cypress-author`](file:///d:/Estudo_QA/testorangeHRM/skills/cypress-author/SKILL.md)**:
    *   **Objetivo:** Criação, modificação e correção de testes Cypress.
    *   **Quando usar:** Solicitações de escrita de novos arquivos de teste (`.cy.js`), adição de novos cenários de testes E2E ou de componente e correção de testes quebrados ou instáveis (*flaky tests*).
*   **[`cypress-docs`](file:///d:/Estudo_QA/testorangeHRM/skills/cypress-docs/SKILL.md)**:
    *   **Objetivo:** Pesquisa estruturada e consulta na documentação oficial do Cypress (priorizando formatos otimizados para LLM).
    *   **Quando usar:** Esclarecimento de sintaxe de comandos (ex: `cy.intercept`), validação de suporte a recursos de rede, configurações de ciclo de vida e asserções específicas.
*   **[`cypress-explain`](file:///d:/Estudo_QA/testorangeHRM/skills/cypress-explain/SKILL.md)**:
    *   **Objetivo:** Revisão passiva, explicação pedagógica e diagnóstico de testes existentes.
    *   **Quando usar:** Solicitação de revisões de código (*code review*), explicações sobre como funciona um determinado teste ou conceituação da arquitetura sem realizar edições no código.

---

## 🚀 Como Começar

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### 1. Instalar as Dependências
Abra o terminal na raiz do projeto e execute:
```bash
npm install
```

### 2. Executar os Testes
O projeto possui dois comandos configurados no `package.json` para facilitar a execução:

* **Modo Headless** (Execução rápida via terminal CLI):
  ```bash
  npm run cypress:run
  ```

* **Modo Interativo** (Interface visual do Cypress para depuração):
  ```bash
  npm run cypress:open
  ```

---

## ⚙️ Comandos Customizados (Custom Commands)

Para simplificar a escrita dos testes e isolar os seletores dinâmicos da biblioteca de componentes do OrangeHRM, criamos comandos personalizados no arquivo `cypress/support/commands.js`:

* **`cy.login(username, password)`**: Preenche as credenciais de login e submete o formulário de login por UI.
* **`cy.navigateToModule(moduleName)`**: Clica no menu lateral esquerdo correspondente ao nome do módulo informado.
* **`cy.selectOxdOption(labelName, optionText)`**: Abre e seleciona uma opção no dropdown padrão de componente select do OrangeHRM (classe `.oxd-select-wrapper`).
* **`cy.fillOxdAutocomplete(labelName, textToType)`**: Digita uma busca no campo autocomplete, aguarda de forma segura que a requisição de API retorne e seleciona a primeira opção da lista.
* **`cy.verifyOxdToast(expectedMessage)`**: Valida a exibição e o texto de mensagens flutuantes temporárias do sistema (*Toasts* de confirmação).

---

## 🔒 Estratégias de Robustez e Estabilização dos Testes

Ao interagir com a aplicação baseada em **React** do OrangeHRM, foram implementadas as seguintes soluções para evitar falsos-negativos (*flakiness*):

1. **Estabilização do Autocomplete (React Detached DOM Fix)**: 
   O React realiza re-renderizações assíncronas do DOM logo após preencher e carregar dados em componentes autocomplete. Para evitar que os elementos fiquem inacessíveis durante a ação de clique, o comando `fillOxdAutocomplete` aguarda a conclusão da chamada de rede usando `cy.wait('@getEmployees')`, aplica um curto delay de `800ms` para estabilização do DOM e aciona o clique de forma forçada (`click({ force: true })`) na opção.
   
2. **Ciclo de Vida do Toast**:
   Redirecionamentos de rota rápidos limpam o DOM e apagam a notificação flutuante de sucesso antes do Cypress validar sua existência. Ajustamos a ordem das asserções para validar o Toast primeiro e, em seguida, asseverar a URL final, o que eliminou a quebra do teste.

3. **Supressão de Exceções Não Tratadas (Uncaught Exceptions)**:
   Configuramos no `cypress/support/e2e.js` um manipulador global para o evento `uncaught:exception`. Isso evita que falhas internas de scripts JavaScript da própria página do OrangeHRM interrompam a execução da nossa suíte de testes.
