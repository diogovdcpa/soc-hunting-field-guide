# HUNT-011 · Exploração no WAF seguida de atividade no servidor — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Uma requisição exploratória teve sucesso e gerou processo, arquivo ou conexão no servidor?

## Fontes

- WAF
- Logs de aplicação
- EDR/XDR de servidor
- FIM
- Inventário de vulnerabilidades

## Pseudocódigo

```text
candidatos = padrão de exploração ou sequência de sondagem no WAF
correlacionar com status/resposta da aplicação por request-id, URI e tempo
priorizar sucesso provável + processo filho, arquivo novo ou saída de rede
expandir IP, URI, payload, aplicação e outros servidores
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Separe scanner, rota, aplicação e regra. Ajuste por falso positivo real e monitore bypass, não apenas volume bloqueado.

## Teste

Em staging autorizado, envie sondagem inofensiva e simule arquivo/processo de teste. Valide correlação WAF → aplicação → servidor.
