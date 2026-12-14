---
title: Como usar no turno
description: Roteiro curto para transformar alerta ou suspeita em investigação com escopo e decisão.
---

## Em 10 minutos

1. **Nomeie a entidade principal:** usuário, host, IP, domínio, arquivo, caixa postal ou recurso cloud.
2. **Fixe a janela:** primeiro evento, último evento e margem antes/depois.
3. **Prove que enxerga:** a fonte cobre o ativo e o período? Há atraso ou fonte silenciosa?
4. **Expanda uma camada:** endpoint pede identidade e rede; e-mail pede endpoint; WAF pede servidor.
5. **Procure o segundo sinal:** um evento isolado raramente fecha a decisão.
6. **Classifique:** benigno, suspeito, incidente ou inconclusivo por gap de telemetria.
7. **Registre o próximo passo:** dono, prazo, evidência e critério de encerramento.

## Perguntas que evitam conclusão fraca

- O que eu esperava ver se a hipótese fosse verdadeira?
- Qual fonte poderia refutar minha conclusão?
- O comportamento é raro para este usuário/host ou apenas raro no ambiente inteiro?
- Há mudança, manutenção, scanner ou automação que explique?
- Se for malicioso, qual é o escopo completo: contas, hosts, dados e persistência?
