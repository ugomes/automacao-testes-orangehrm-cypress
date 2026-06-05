# Lógica Assíncrona (Asynchronous Logic)

O Cypress usa uma fila de comandos (command queue) e não é baseado em Promises. O uso de Promises ou recursos como `async`/`await` pode introduzir flacidez ou instabilidade nos testes.

A lógica assíncrona incorreta pode causar erros como:
* "returned a promise while also invoking cy commands" (retornou uma promise enquanto também invocava comandos cy)
* "commands still in queue after test finished" (comandos ainda na fila após o teste terminar)

**Evite:**
* Misturar comandos `cy` com Promises manuais
* Retornar valores que não sejam encadeamentos do Cypress (Cypress chains)
* Esquecer de retornar uma Promise
* Usar código assíncrono (`setTimeout`) sem informar ao Mocha

**Prefira:**
* Fazer `return` de Promises, se utilizadas
* Ou evitar Promises inteiramente e manter-se nos encadeamentos do Cypress

Nunca misture encadeamentos do Cypress com controle assíncrono externo, a menos que compreenda totalmente o ciclo de vida.
