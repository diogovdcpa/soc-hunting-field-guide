# HUNT-005 · Novo administrador ou grupo privilegiado alterado — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Quem ganhou privilégio, quem concedeu e esse acesso foi usado depois?

## Fontes

- AD
- Entra ID/IdP
- PAM/PIM
- Cloud IAM
- IAM/HR/chamados

## Pseudocódigo

```text
eventos = criação de conta, grupo privilegiado, papel, chave e delegação
enriquecer com ator, aprovação, prazo, dono e privilégio efetivo
priorizar sem chamado, ator raro, alvo dormente/externo e uso imediato
revisar privilégio antigo sem uso ou sem dono
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Integre chamado e janela de mudança. Allowlist de automação por identidade, origem e tipo de concessão, com revisão periódica.

## Teste

Em lab, conceda grupo privilegiado, use a conta e remova. O alerta deve mostrar ator, alvo, privilégio efetivo e primeiro uso.
