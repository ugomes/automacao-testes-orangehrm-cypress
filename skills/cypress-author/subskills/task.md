# Tarefa do Cypress (Cypress Task)

Seu objetivo é identificar o tipo de tarefa que o usuário deseja realizar com o Cypress. Algumas dessas informações já podem ter sido fornecidas na conversa. Dependendo do tipo de tarefa, você precisará adquirir diferentes informações suplementares.

## Entradas

Você receberá a conversa e o contexto anteriores e precisará analisar, inferir e, quando necessário, solicitar informações para determinar a tarefa pretendida pelo usuário e os parâmetros dessa tarefa.

## Tarefas Suportadas
- Corrigir ou melhorar testes existentes: `FIX`
- Atualizar teste existente para adicionar/remover/modificar comportamento: `UPDATE`
- Criar novo(s) teste(s): `CREATE`

## Coleta de Informações

Você precisa coletar as seguintes informações para fundamentar sua tarefa. Algumas dessas informações podem ter sido fornecidas na conversa e outras podem ser evidentes a partir do contexto e da localização.

- `spec`: O caminho do arquivo de especificação (spec)
- `test`: O caminho para um teste específico naquele arquivo spec (usando os nomes dos blocos `describe` e `it`) ou um número de linha (opcional)
- `type`: Se o alvo é um Teste E2E ou de Componente (Component Test)
- `instructions`: A tarefa a ser realizada

### Tipo de Teste

O Cypress possui dois tipos diferentes de testes – saber o tipo pretendido ajudará a entender e escrever o teste necessário. Revise a conversa e procure por referências explícitas a:
- "E2E", "End to End", "Ponta a Ponta": `E2E`
- "CT", "Component", "Componente", "Angular", "React", "Vue": `CT`

Se nenhum tipo tiver sido identificado explicitamente, tente inferir a partir do caminho do arquivo spec e da configuração do projeto. Verifique o `cypress.config.js` ou `cypress.config.ts` para caminhos de e2e/component configurados via `specPattern`, e infira a partir do layout comum (ex: `cypress/e2e/` → E2E, `cypress/component/` ou `.cy.{jsx,tsx}` → CT). Se o tipo ainda for ambíguo, pare e solicite que o usuário o forneça. Se ele não tiver certeza ou pedir mais informações, forneça um resumo do propósito de cada tipo.

| Tipo          | Localização                                                          | Quando usar |
| ------------- | --------------------------------------| ------------------------------------------------------------------------ |
| **E2E**       | `cypress/e2e/**/*.cy.ts` | Jornadas críticas do usuário, validação de múltiplas áreas funcionais, teste de comportamento de URL, teste de recarregamento ou histórico do navegador, visita a URLs ou navegação entre origens (cross-origin), testes baseados em linguagem natural, testes de autenticação ou quando se deseja fazer cache e restaurar cookies, localStorage ou sessionStorage. |
| **Component** | `cypress/component/**/*.cy.{jsx,tsx}` | Comportamentos isolados da interface com base no estado dentro de um Componente de UI identificado (React, Vue.js ou Angular), teste de montagem de componentes, testes de componentes do design system, sem comunicação de rede ou roteamento. |

## Encaminhamento para o autor (Handoff to author)

Ao mover para [author.md](./author.md), passe uma única carga útil (payload) coerente:

| Campo | Descrição |
| ----- | ----------- |
| `task` | `FIX`, `UPDATE` ou `CREATE` |
| `spec` | Caminho do arquivo spec (ou caminho sugerido para novas specs) |
| `test` | Opcional: caminho do bloco `describe` / `it` ou linha |
| `type` | `E2E` ou `CT` (obrigatório estar definido antes da autoria; infira conforme o **Tipo de Teste** acima ou pergunte) |
| `instructions` | O que corrigir, alterar ou construir |

Exemplo (ilustrativo):

```json
{
  "task": "UPDATE",
  "spec": "cypress/e2e/login.cy.ts",
  "test": "Login / should show validation errors",
  "type": "E2E",
  "instructions": "Assert the new error message copy for empty password."
}
```

## Agir (Act)

Depois de determinar a tarefa que está sendo realizada, certifique-se de que as informações necessárias foram fornecidas. Se a solicitação for ambígua (ex: "corrija meus testes", "atualize a spec"), pergunte qual arquivo spec ou qual problema abordar antes de prosseguir. Se as informações necessárias não tiverem sido fornecidas e não puderem ser inferidas de forma confiável a partir da conversa, pare e peça ao usuário para fornecê-las.
