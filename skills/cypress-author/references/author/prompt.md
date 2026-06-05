# `cy.prompt`

Use estes fatores para decidir se deve usar o comando `cy.prompt`.

## Indicações Positivas
- O usuário solicita o `cy.prompt` diretamente.
- O usuário faz referência ao uso de "linguagem natural", "IA", "LLM", "seguir etapas", "pensar", "autocorreção (self-healing)" ou "raciocinar". Isso não é obrigatório, mas é um sinal positivo muito forte.
- O usuário fornece uma lista de etapas ou comportamentos, especialmente se for uma lista ordenada.
- O projeto está conectado ao Cypress Cloud (`projectId` está preenchido no arquivo de configuração do Cypress).
- O projeto está usando o Cypress 15.4.0 ou mais recente.

## Indicações Negativas
- O projeto está usando uma versão do Cypress anterior à 15.4.0.
- O projeto *não* está conectado ao Cypress Cloud.
- O usuário manifesta o desejo de *não* usar IA.
- O usuário manifesta o desejo de que o teste funcione offline.
- O arquivo de configuração do Cypress do projeto desativa explicitamente o `cy.prompt` incluindo `experimentalPromptCommand: false`.
