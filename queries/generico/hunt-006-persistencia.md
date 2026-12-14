# HUNT-006 · Persistência por tarefa, serviço ou WMI — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Foram criados mecanismos de persistência raros ou fora do processo de gestão?

## Fontes

- EDR/XDR
- Windows Event Logs
- Sysmon
- AD/GPO
- Gestão de endpoint

## Pseudocódigo

```text
eventos = criação/alteração de tarefa, serviço e assinatura WMI
agrupar por comando, caminho, autor, gatilho e host
priorizar pasta de usuário, script codificado, nome aleatório e privilégio alto
ligar criação ao processo pai, logon e execução seguinte
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Baseline por função e pacote de software. Allowlist por assinatura, caminho, autor de gestão e grupo de hosts, com expiração.

## Teste

Em lab, crie tarefa, serviço e assinatura WMI benignos com comandos diferentes. Valide coleta, alerta e diferenciação de instalador legítimo.
