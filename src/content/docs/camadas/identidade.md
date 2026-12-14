---
title: Identidade
description: AD, Entra ID/IdP, MFA, PAM/PIM, ITDR e UEBA para provar quem acessou, com qual risco e qual privilégio.
---

AD, Entra ID/IdP, MFA, PAM/PIM, ITDR e UEBA para provar quem acessou, com qual risco e qual privilégio.

## Perguntas que esta camada responde

- Quem autenticou, de onde, em qual dispositivo e aplicação?
- Houve MFA, risco, token ou consentimento incomum?
- Quem ganhou privilégio e usou esse acesso depois?

## Campos mínimos

- `conta`
- `origem`
- `dispositivo`
- `aplicação`
- `resultado`
- `MFA`
- `grupo/papel`
- `sessão`

## Pontos cegos comuns

- Conta de serviço sem dono
- Log de AD incompleto
- Sessão sem vínculo com dispositivo
- PAM fora do SIEM

## Pivôs

- Conta
- Dispositivo
- IP/ASN
- Grupo/papel
- Aplicação
- Sessão

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
