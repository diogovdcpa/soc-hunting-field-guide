# HUNT-012 · Cloud: chave, papel privilegiado, log desativado ou storage público — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Mudanças de identidade ou exposição em cloud criaram caminho de acesso indevido?

## Fontes

- CloudTrail/Azure Activity/GCP Audit
- IAM/CIEM
- CSPM
- IdP
- Logs de storage/dados

## Pseudocódigo

```text
ações sensíveis = chave, papel, política, log, rede, storage/snapshot público
enriquecer com ator, pipeline/IaC, aprovação, origem e privilégio
priorizar ator raro, recurso crítico e uso logo após mudança
expandir contas/regiões e dados acessados
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Allowlist por identidade de pipeline, repositório, conta e tipo de mudança. Não libere ação sensível só porque veio de IP corporativo.

## Teste

Em conta sandbox, crie chave, altere papel, exponha objeto de teste e desative log controlado. Valide alerta, ator e restauração.
