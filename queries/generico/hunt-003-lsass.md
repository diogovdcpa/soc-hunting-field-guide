# HUNT-003 · Acesso suspeito ao LSASS — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Algum processo incomum acessou a memória do LSASS ou gerou material de credencial?

## Fontes

- EDR/XDR
- Sysmon/Windows
- AD/Entra ID
- PAM

## Pseudocódigo

```text
alvo = lsass.exe
candidatos = processo origem fora do baseline de segurança/backup/forense
priorizar máscara ampla, caminho de usuário, não assinado, dump e logon posterior
expandir para contas logadas no host e destinos acessados depois
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Allowlist por assinatura, caminho, hash/versionamento do agente e grupo de hosts. Revisar após atualização de EDR/backup para não liberar nome genérico.

## Teste

Somente em lab isolado e autorizado, simule acesso controlado ou use dataset sintético. Valide alerta, contexto de contas e ausência de falso positivo do EDR.
