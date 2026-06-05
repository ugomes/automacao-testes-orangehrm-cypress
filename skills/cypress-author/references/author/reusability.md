# Padrões Reutilizáveis (Reusable Patterns)

Considere extrair conteúdos repetidos ou reutilizáveis.

## Hooks

Prefira os hooks `before` e `beforeEach` para a preparação e configuração necessárias. Considere extrair o conteúdo de testes existentes para um hook compartilhado caso passos semelhantes sejam necessários em um novo teste.

Sempre prefira definir aliases (apelidos) no `beforeEach` em vez do `before`. O código nos hooks `before` é executado apenas uma vez e, entre os testes, o Cypress remove todos os aliases, fazendo com que os testes subsequentes não tenham acesso a eles.

## Estado do Navegador Repetido

Considere o comando `cy.session` para situações em que o estado do navegador (como autenticação em cookies, localStorage ou sessionStorage) é estabelecido repetidamente.

## Comandos Personalizados (Custom Commands)

Sempre revise os Comandos Personalizados do Cypress existentes e prefira usá-los quando possível. Considere extrair passos repetidos ou compartilhados em novos Comandos Personalizados, especialmente se este projeto já os utiliza.
