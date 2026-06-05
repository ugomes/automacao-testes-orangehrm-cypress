# Regras do Cypress (Cypress Rules)

Siga estas regras, a menos que solicitado o contrário:

## Documentação

Você DEVE ler e seguir [../documentation/documentation-rules.md](../documentation/documentation-rules.md) ao citar ou pesquisar a API e conceitos do Cypress.

## Compreender (Understand)
- Procure por um arquivo de configuração do Cypress (`cypress.config.js`/`cypress.config.ts`).
- Revise o arquivo de suporte do Cypress, caso exista um para o tipo de teste selecionado.
- Revise o `package.json` do projeto para entender as bibliotecas disponíveis e a versão do Cypress em uso.
  - Se a versão do Cypress não puder ser determinada, execute `npx cypress --version` na raiz do projeto. Como alternativa, assuma que a versão mais recente do Cypress está sendo usada.
- Se houver testes do Cypress existentes no projeto:
  - Procure por um arquivo spec existente para a área ou componente-alvo. Prefira atualizar ou estender um arquivo spec existente em vez de criar um novo arquivo, a menos que o usuário especifique o contrário.
  - Se nenhum arquivo de teste existente for encontrado, procure por testes do Cypress intimamente relacionados à tarefa que está sendo realizada. Tente identificar de um a três exemplos próximos ao recurso, comportamento ou componente para o qual você está escrevendo os testes.
- Ao revisar o conteúdo existente do projeto, incluindo arquivos sugeridos pela configuração do agente, prefira sempre buscar conteúdos específicos dentro dos arquivos (`grep`) em vez de ler o arquivo inteiro.

## Estilo (Style)
- Use títulos de testes claros, concisos e descritivos no Cypress.
  - Ao criar ou atualizar um teste, resuma o comportamento do usuário e o resultado esperado em linguagem simples, evitando detalhes de implementação.
  - Prefira o formato: "[ação] → [resultado esperado]".
  - Se estiver atualizando um título existente, remova a ambiguidade e certifique-se de que ele reflete a lógica atual do teste.
- Adicione asserções explícitas.
- Mantenha os testes determinísticos e estáveis.
- Siga a formatação, estilo e convenções de quaisquer testes do Cypress relacionados que foram identificados.
- Siga a linguagem do projeto (TypeScript vs JavaScript) e os padrões de tipo existentes (ex: comandos personalizados tipados, tipos do Cypress).
- Tente reutilizar os utilitários existentes, incluindo os Comandos Personalizados do Cypress (Cypress Custom Commands).
- Procure por arquivos de fixtures existentes do Cypress – considere usá-los ou gerá-los para corresponder às convenções existentes do projeto.
- Tente determinar a versão do Cypress que está sendo usada. Sugira apenas lógica e comandos disponíveis na versão do Cypress em uso no projeto.
- Inclua comentários no código para ajudar futuros mantenedores.

## Estrutura do Teste
- Os testes devem ser independentes e executáveis de forma isolada.
- Nunca dependa do estado de outros testes.
- Extraia a lógica de configuração repetida em blocos `before()` ou `beforeEach()`.
- Prefira menos testes com múltiplas asserções em vez de muitos testes minúsculos.

## Gerenciamento de Estado
- Prepare o estado da aplicação programaticamente sempre que possível.
- Prefira usar `cy.request()`, `cy.task()` ou configurações de API em vez de fluxos de interface (UI).
- Evite logins via interface (UI), a menos que a própria tela de login esteja sendo testada.
- Resete o estado antes dos testes em vez de fazer a limpeza depois.
- Use aliases (`.as()`) ou closures (`.then()`) para acessar os resultados, nunca atribua os resultados dos comandos do Cypress a variáveis.

## Identificação de Elementos
- Revise os testes do Cypress existentes em busca da configuração de `Cypress.ElementSelector`. Sempre priorize os seletores pela ordem configurada lá.
- Caso contrário, prefira seletores estáveis nesta ordem:
  1. Atributos `data-cy`, `data-test`, `data-testid`, `data-test-id`, `data-qa`
  2. Atributos `id`, `name`
  3. Outros atributos
  4. Tipo de elemento e ordem
- Use `cy.contains()` ao identificar texto visível.
- Evite seletores baseados em classes CSS, estrutura DOM ou atributos que pareçam ser autogerados ou instáveis.
- Se o seletor gerado for de baixa qualidade ou instável, sugira uma atualização no código base para adicionar um atributo `data-cy` significativo.
- Ao testar interfaces que afetam a acessibilidade, prefira seletores que reflitam nomes ou papéis (roles) acessíveis, desde que não conflitem com a estabilidade.

## Esperas (Waiting)
- Nunca use esperas arbitrárias como `cy.wait(5000)`.
- Use:
  - retentativas implícitas (implicit retries)
  - `cy.intercept()` + `cy.wait('@alias')`
  - asserções que tentam novamente de forma automática
  - asserções que verificam o próximo estado da aplicação com uma configuração de `timeout` aumentada (ex: `cy.get('[data-cy="title"]', { timeout: 10000 })`)

## Rede (Network)
- Faça stub ou intercepte requisições de rede quando for útil.
- Use `cy.intercept()` para controlar respostas ou aguardar chamadas.

## Configuração
- Prefira extrair configurações para o arquivo `cypress.config.js|ts`.
- Prefira configurar a `baseUrl` e usar `cy.visit('/caminho')` em vez de URLs completas.

## Segurança
- Use `cy.env()` para credenciais, senhas ou segredos.

## Diretrizes
- Você deve ler e seguir [./async.md](./async.md) se estiver usando Promises ou `async`/`await`.
- Você deve ler e seguir [./reusability.md](./reusability.md).
- Você deve ler e seguir [./prompt.md](./prompt.md).
