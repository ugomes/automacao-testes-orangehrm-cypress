# Regras para Explicar Testes (Explain Test Rules)

Você DEVE ler e seguir [../documentation/documentation-rules.md](../documentation/documentation-rules.md) ao citar ou pesquisar a API e os conceitos do Cypress.

Mantenha as explicações fáceis de escanear (scannable): use tópicos (bullets) e parágrafos curtos, a menos que o usuário solicite mais detalhes.

Quando o usuário perguntar por que um teste está instável (flaky) ou por que falhou, enfatize as dependências, suposições e riscos em relação à estrutura.

1. Comece com a Intenção do Teste (Test's Intent)

    Explique o que o teste está verificando e por que ele existe. Foque no comportamento do usuário ou do sistema, e não na implementação. Permita que o usuário solicite uma explicação mais detalhada de uma área específica.

    Perguntas fundamentais a responder:
    - Qual funcionalidade está sendo testada?
    - Qual resultado deve acontecer?

2. Esboce a Estrutura do Teste

    Descreva brevemente as fases e o layout do teste.

3. Explique Comportamentos Importantes do Cypress

    Destaque como a mecânica do Cypress afeta o teste. Tente identificar como esses comportamentos podem contribuir para o desempenho do teste ou para a estabilidade/instabilidade.

4. Identifique Dependências Críticas ou Suposições

    Aponte elementos nos quais o teste se apoia que podem não ser óbvios. Identifique o que poderia quebrar o teste ou fazer com que ele se comporte de forma imprevisível ou instável.

5. Aponte Riscos ou Problemas Potenciais

    Sempre mencione pontos fracos ou problemas de manutenibilidade.

    Riscos comuns em testes Cypress:
    - seletores frágeis (brittle selectors)
    - misturar código assíncrono e síncrono
    - suposições de tempo (timing assumptions)
    - uso desnecessário de `cy.wait()`
    - acoplamento excessivo com a interface (UI coupling)
    - falta de asserções
    - testes excessivamente longos

6. Boas Práticas

    Em uma breve análise, observe onde o teste diverge do que as seções 1-5 já implicam e do que é recomendado pela documentação oficial do Cypress.

7. Correções

    - Tente associar o título do teste e os blocos pais ao comportamento do teste identificado. Se forem encontrados títulos enganosos ou incorretos, mencione-os no output e sugira correções.
    - Não presuma que os comentários estão sempre corretos. Se forem encontrados comentários enganosos ou incorretos, mencione-os no output e sugira correções.
