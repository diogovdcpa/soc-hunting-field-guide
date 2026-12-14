# HUNT-009 · Destino raro, beaconing ou DNS incomum — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Hosts mantêm comunicação periódica ou consultas DNS compatíveis com C2/túnel?

## Fontes

- DNS resolver
- Proxy/firewall
- NDR
- EDR/XDR
- Threat intelligence

## Pseudocódigo

```text
destinos raros por host/usuário/processo e idade/reputação
beaconing = intervalos repetidos com baixa variação, mesmo com jitter
DNS = comprimento, entropia, subdomínios únicos, tipo TXT/NULL e NXDOMAIN
pontuar destino + processo + periodicidade + estrutura + comportamento do host
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Baseline por processo/serviço e categoria. Allowlist por domínio + processo + grupo de hosts, com revisão porque CDN e domínio podem mudar de dono.

## Teste

Use logs sintéticos de beacon com jitter e consultas DNS longas em lab. Valide score e falso positivo com telemetria legítima simulada.
