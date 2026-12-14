# HUNT-008 · Phishing entregue até o endpoint — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Mensagens entregues geraram clique, anexo executado ou conexão suspeita?

## Fontes

- Antispam/SEG
- Mailbox audit
- Proxy/DNS
- EDR/XDR
- IdP/OAuth

## Pseudocódigo

```text
campanha = remetente, domínio, assunto, URL, hash e infraestrutura
destinatários entregues → clique/download → execução/logon/consentimento
priorizar quem interagiu e quem tem privilégio ou acesso sensível
expandir variantes da campanha, não só message-id
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Allowlist de simulação e remetentes transacionais com domínio/infraestrutura, não só nome exibido. Meça clique e comprometimento separadamente.

## Teste

Use cabeçalhos e logs sintéticos ou simulação aprovada. Valide agrupamento de campanha, lista de destinatários e correlação com clique/logon.
