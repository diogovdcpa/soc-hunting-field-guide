# HUNT-000 · Fonte silenciosa ou telemetria degradada — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Quais fontes, ativos ou usuários pararam de enviar telemetria útil sem que o SOC percebesse?

## Fontes

- SIEM/XDR
- Inventário/CMDB
- Saúde de agente/coletor
- Calendário de mudanças

## Pseudocódigo

```text
esperado = inventário de ativos × fontes obrigatórias por tipo/criticidade
observado = último evento, volume e qualidade por ativo/fonte na janela
candidatos = esperado sem observado OU volume < baseline OU parse degradado
priorizar por criticidade, tempo de silêncio, número de ativos e fonte compartilhada
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Allowlist somente com dono, motivo e expiração. Separe ativo desligado, manutenção e fonte esparsa. Meça falsos positivos por causa raiz, não só por ativo.

## Teste

Em lab, pare um agente/coletor, quebre um parse sintético e atrase uma API. O alerta deve indicar ativo, fonte, último evento, período cego e dependências afetadas.
