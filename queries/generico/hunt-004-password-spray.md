# HUNT-004 · Password spray, força bruta e sucesso após falhas — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Uma conta ou origem teve muitas falhas seguidas de sucesso ou desafio MFA incomum?

## Fontes

- AD
- Entra ID/IdP
- VPN/ZTNA
- MFA
- E-mail/SaaS

## Pseudocódigo

```text
agrupar falhas por origem, conta, aplicação e janelas de 10 min, 1 h e 24 h
spray = muitas contas distintas com poucas falhas por conta
guessing/stuffing = muitas falhas ou origens contra contas específicas
priorizar sucesso após falhas, MFA repetido e sessão fora do baseline
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Separe VPN, e-mail, SaaS e serviço. Trate NAT, viagem, conta de serviço e senha antiga com contexto e expiração de exceção.

## Teste

Use dataset sintético ou IdP de lab com falhas controladas. Valide classificação spray/guessing, sucesso posterior e alerta de MFA repetido.
