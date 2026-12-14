---
title: Rede e acesso remoto
description: Firewall/NGFW, IPS/IDS, NDR, DNS, proxy, NAC, VPN e ZTNA para provar comunicação, caminho e exposição.
---

Firewall/NGFW, IPS/IDS, NDR, DNS, proxy, NAC, VPN e ZTNA para provar comunicação, caminho e exposição.

## Perguntas que esta camada responde

- Quem falou com quem, quando, por qual protocolo e com qual volume?
- O destino é raro, periódico ou recém-criado?
- O acesso remoto tinha dispositivo e postura confiáveis?

## Campos mínimos

- `origem`
- `destino`
- `porta/protocolo`
- `domínio/SNI`
- `bytes`
- `ação`
- `usuário`
- `dispositivo`

## Pontos cegos comuns

- NAT sem tradução guardada
- DNS fora do resolvedor corporativo
- Tráfego leste-oeste sem sensor
- Proxy com bypass

## Pivôs

- IP
- Domínio
- Usuário
- Host
- Sessão VPN/ZTNA
- Processo

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
