---
title: Cloud e plataforma
description: Logs de cloud, CSPM/CWPP/CNAPP/CDR/CIEM, Kubernetes e containers para investigar identidade, recurso e workload.
---

Logs de cloud, CSPM/CWPP/CNAPP/CDR/CIEM, Kubernetes e containers para investigar identidade, recurso e workload.

## Perguntas que esta camada responde

- Quem chamou qual API, em qual recurso e com qual resultado?
- Houve nova chave, papel, rede pública ou log desativado?
- O workload executou algo fora do padrão?

## Campos mínimos

- `ator`
- `conta/projeto`
- `região`
- `API/ação`
- `recurso`
- `origem`
- `resultado`
- `política`

## Pontos cegos comuns

- Data plane sem log
- Conta shadow fora do inventário
- Retenção curta
- Kubernetes sem audit log

## Pivôs

- Ator
- Recurso
- Papel
- Chave
- Workload
- Dados

## Saúde da fonte

Antes de concluir, confira cobertura dos ativos esperados, último evento, atraso, parse dos campos mínimos, retenção e mudanças recentes de coletor/API. Se algo falhar, registre o resultado como inconclusivo por gap e abra correção.

:::note[Status]
Guia inicial do esqueleto. Adaptadores por fornecedor entram depois de teste, com campos e limitações documentados.
:::
