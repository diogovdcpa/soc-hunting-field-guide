---
title: E-mail e colaboração
description: Antispam/SEG, anti-phishing, sandbox, auditoria de caixa e colaboração para ligar campanha ao endpoint e à identidade.
---

Antispam/SEG, anti-phishing, sandbox, auditoria de caixa e colaboração para ligar campanha ao endpoint e à identidade.

## Perguntas que esta camada responde

- A mensagem foi entregue, bloqueada, liberada ou clicada?
- Quem mais recebeu a mesma campanha?
- Houve regra de caixa, compartilhamento ou consentimento depois?

## Campos mínimos

- `message-id`
- `remetente`
- `destinatário`
- `URL`
- `anexo/hash`
- `veredito`
- `entrega`
- `clique`

## Pontos cegos comuns

- Clique sem log
- Anexo reescrito sem hash original
- Caixa sem auditoria
- Campanha interna confundida com ataque

## Pivôs

- Mensagem
- URL
- Anexo
- Destinatário
- Host
- Conta

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
