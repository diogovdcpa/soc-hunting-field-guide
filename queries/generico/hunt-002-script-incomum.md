# HUNT-002 · Script com download, codificação ou execução incomum — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Há PowerShell ou outro interpretador executando código oculto, baixado ou fora do padrão?

## Fontes

- EDR/XDR
- PowerShell ScriptBlock/Module Logging
- AMSI
- Proxy/DNS

## Pseudocódigo

```text
interpretadores = PowerShell, cmd, wscript, cscript, mshta e equivalentes
sinais = codificação, download, execução em memória, janela oculta, bypass, caminho raro
pontuar combinação de sinais + raridade de usuário/host/pai
expandir para rede, arquivo, persistência, credencial e movimento lateral
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Baseline por grupo: TI, servidores, estações comuns e contas de serviço. Allowlist por assinatura/caminho/origem do script, com revisão periódica.

## Teste

Em lab, execute script benigno codificado que apenas registra texto e baixe arquivo interno de teste. A regra deve diferenciar isso de download externo com pai incomum.
