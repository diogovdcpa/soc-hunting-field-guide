---
title: Aplicação e API
description: WAF/WAAP, API security, CDN, RASP e logs de aplicação para separar tentativa, sucesso e impacto no servidor.
---

WAF/WAAP, API security, CDN, RASP e logs de aplicação para separar tentativa, sucesso e impacto no servidor.

## Perguntas que esta camada responde

- A requisição foi tentativa ou teve sucesso?
- Qual usuário/sessão e objeto foram afetados?
- Houve processo, arquivo ou conexão anômala no servidor depois?

## Campos mínimos

- `IP`
- `URI`
- `método`
- `status`
- `usuário/sessão`
- `payload resumido`
- `regra`
- `latência/erro`

## Pontos cegos comuns

- WAF só com bloqueio, sem sucesso
- Log sem ID de correlação
- API sem auditoria de objeto
- Servidor sem EDR

## Pivôs

- IP
- URI
- Sessão
- Servidor
- Processo
- Arquivo

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
