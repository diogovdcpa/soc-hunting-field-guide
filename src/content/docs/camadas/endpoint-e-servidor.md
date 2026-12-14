---
title: Endpoint e servidor
description: XDR, EDR, EPP/ePO, HIPS, FIM e gestão de endpoint como fonte primária de execução e persistência.
---

XDR, EDR, EPP/ePO, HIPS, FIM e gestão de endpoint como fonte primária de execução e persistência.

## Perguntas que esta camada responde

- Que processo executou, com qual pai, usuário, linha de comando e hash?
- Houve arquivo, registro, serviço, tarefa ou conexão depois?
- O agente está saudável e enxerga todos os hosts esperados?

## Campos mínimos

- `host`
- `usuário`
- `processo e pai`
- `linha de comando`
- `hash`
- `arquivo`
- `conexão`
- `veredito/ação`

## Pontos cegos comuns

- Host sem agente ou agente parado
- Linha de comando truncada
- Servidor sem EDR
- Exclusão ampla de pasta/processo

## Pivôs

- Usuário
- Hash
- Domínio/IP
- Arquivo
- Logon
- Persistência

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
