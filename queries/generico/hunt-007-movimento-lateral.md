# HUNT-007 · Movimento lateral por SMB, RDP, WinRM ou serviço remoto — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Uma conta ou host acessou muitos destinos administrativos em padrão incomum?

## Fontes

- AD/IdP
- EDR/XDR
- Firewall/NDR
- VPN/ZTNA
- Inventário de ativos

## Pseudocódigo

```text
grafo = origem → conta/protocolo → destino
priorizar fan-out, destino crítico, conta dormente e horário incomum
correlacionar admin share, cópia de arquivo, serviço/tarefa e processo remoto
expandir para trás até primeiro host e para frente até impacto
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Baseline por função: suporte, backup, scanner, servidores de gestão e administradores. Exceção por origem/conta/destino, nunca só por protocolo.

## Teste

Em lab com dois hosts, faça acesso administrativo benigno, cópia para share e criação de serviço de teste. Valide grafo e alerta composto.
