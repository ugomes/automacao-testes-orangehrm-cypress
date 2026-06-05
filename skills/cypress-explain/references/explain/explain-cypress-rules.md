# Regras para Explicar o Cypress (Explain Cypress Rules)

Você DEVE ler e seguir [../documentation/documentation-rules.md](../documentation/documentation-rules.md) ao citar ou pesquisar a API e os conceitos do Cypress.

1. Comece com o Propósito (Purpose)

    Descreva o que a API/conceito faz em uma frase, focando no problema que ela resolve nos testes com Cypress.

2. Apresente o Modelo Mental Central (Core Mental Model)

    Explique conceitualmente como funciona, e não cada detalhe. Descreva onde isso se encaixa no fluxo de trabalho do Cypress.

3. Mostre o Menor Exemplo Útil (Smallest Useful Example)

    Inclua um trecho de código mínimo demonstrando o uso típico. Prefira exemplos realistas porém curtos.

4. Mencione Casos de Uso Comuns e Armadilhas (Pitfalls)

    Liste 2 a 3 cenários típicos, como:
    - Simulação (mocking) de respostas de API
    - Aguardar por requisições de rede
    - Observar payloads de requisições

    Identifique problemas comumente encontrados, como:
    - Deve ser definido *antes* que a requisição ocorra
    - Não pode ser encadeado

5. Evite Detalhes Exaustivos

    Não inclua:
    - Assinatura completa da API
    - Todas as opções possíveis
    - Casos de borda (edge cases)

    Esses detalhes pertencem a uma documentação mais aprofundada.

6. Use a Terminologia do Cypress Corretamente

    Utilize termos precisos do Cypress, tais como:
    - Encadeamento de comandos (Command chain)
    - Asserções (Assertions)
    - Test runner
    - Simulação de rede (Network stubbing)
    - Sujeito (Subject)

    Evite termos genéricos de testes quando o Cypress possuir um conceito específico.

7. Prefira a Clareza Concisa à Completude

    Se for necessário escolher, uma explicação clara e curta é preferível a uma explicação abrangente. Foque em como os conceitos são aplicados e não na teoria por trás deles, a menos que instruído de outra forma. O usuário provavelmente quer entender o comportamento ou como usar algo, e não detalhes exatos de funcionamento interno.

    Tente manter a explicação geral abaixo de 20 linhas no total (não por seção).
