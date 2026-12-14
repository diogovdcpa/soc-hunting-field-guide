# HUNT-010 · Coleta, compactação e upload — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Dados foram coletados ou compactados e depois enviados para fora?

## Fontes

- EDR/XDR
- DLP/CASB
- Proxy/firewall
- E-mail/cloud audit
- Classificação de dados

## Pseudocódigo

```text
sequência = acesso/coletar → compactar/renomear → enviar
comparar volume e destino com baseline do usuário/função
priorizar dado sensível, destino pessoal/raro e fora de horário
expandir outros arquivos, destinos e contas do mesmo usuário/host
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Baseline por função, destino e tenant. Allowlist de backup/migração com dono, janela e expiração.

## Teste

Use arquivos sintéticos classificados como teste, compacte e envie para destino interno controlado. Valide sequência, volume e classificação.
