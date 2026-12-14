---
title: "HUNT-006 · Persistência por tarefa, serviço ou WMI"
description: "Foram criados mecanismos de persistência raros ou fora do processo de gestão?"
sidebar:
  label: "HUNT-006 · Persistência por tarefa, serviço ou WMI"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Foram criados mecanismos de persistência raros ou fora do processo de gestão?

## Por que este hunt importa

Tarefa, serviço e WMI são mecanismos legítimos de gestão e persistência. O diferencial está em autor, comando, caminho, gatilho, assinatura e relação com comprometimento anterior.

## Ficha rápida

- **Camadas:** Endpoint e servidor, Identidade
- **Fontes:** EDR/XDR, Windows Event Logs, Sysmon, AD/GPO, Gestão de endpoint
- **MITRE ATT&CK:** T1053.005 Scheduled Task, T1543.003 Windows Service, T1546.003 WMI Event Subscription
- **Dificuldade:** intermediário
- **Janela sugerida:** 7 dias para criação recente; 30 dias para baseline e mecanismo antigo
- **Tempo estimado:** 60 a 90 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante com execução e privilégio suficiente |
| **Behavior** | Cria tarefa, serviço ou assinatura WMI para voltar após reinício/logon |
| **Location** | Estações e servidores Windows |
| **Evidence** | Criação rara, comando em pasta de usuário, autor incomum e execução posterior |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| EDR/XDR | host, autor, processo criador, comando, arquivo, assinatura | Criação e execução ligadas | Mecanismo antigo pode não ter evento de criação retido |
| Windows/Sysmon | tarefa 4698/4702, serviço 7045/4697, WMI 19/20/21 quando configurado | Auditoria ativa nos ativos críticos | Evento sem comando completo reduz análise |
| Gestão/GPO | política, pacote, dono, janela, versão | Mecanismo esperado por grupo de hosts | Instalador local fora da gestão |

## Lógica genérica

```text
eventos = criação/alteração de tarefa, serviço e assinatura WMI
agrupar por comando, caminho, autor, gatilho e host
priorizar pasta de usuário, script codificado, nome aleatório e privilégio alto
ligar criação ao processo pai, logon e execução seguinte
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Inventário e raridade

Liste mecanismos novos/alterados e compare com baseline por função do host. Nome parecido com legítimo não basta.

### 2. Comando e arquivo

Inspecione executável, script, assinatura, hash, permissões e possibilidade de troca por usuário comum.

### 3. Autor e origem

Identifique conta, processo criador, logon, instalação e mudança associada.

### 4. Execução e persistência

Confirme se já executou, com qual privilégio, rede e filhos. Procure o mesmo mecanismo em outros hosts.

## Sinais que aumentam a suspeita

- Comando em Temp/AppData/Downloads ou compartilhamento incomum
- Script codificado ou LOLBin como ação principal
- Autor é usuário/serviço que não gerencia o host
- Nome aleatório, descrição vazia e gatilho frequente
- Criação logo após phishing, LSASS ou movimento lateral

## Explicações benignas e como validar

- Instalador corporativo
- GPO ou ferramenta de gestão
- Atualização de aplicação
- Instalador corporativo assinado
- GPO/ferramenta de gestão com pacote conhecido
- Serviço de aplicação com caminho e dono estáveis
- Tarefa de backup/monitoramento documentada

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Autor
- Comando
- Executável
- Host
- Processo criador

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Capture definição completa antes de desativar. Se houver payload, isole host, preserve arquivo/hash e procure origem e outros mecanismos. Remover só a tarefa pode deixar o acesso inicial aberto.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Alerta de criação/alteração com modificadores: caminho de usuário, script, autor raro, privilégio alto e nome/comando raro no parque.

**Tuning:** Baseline por função e pacote de software. Allowlist por assinatura, caminho, autor de gestão e grupo de hosts, com expiração.

**Teste em lab:** Em lab, crie tarefa, serviço e assinatura WMI benignos com comandos diferentes. Valide coleta, alerta e diferenciação de instalador legítimo.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Mecanismo antigo pode estar fora da retenção
- Software legítimo usa nomes e caminhos variados
- WMI pode ter pouca telemetria padrão
- Atacante pode alterar mecanismo existente em vez de criar

## Referências

- MITRE ATT&CK Enterprise: T1053.005 Scheduled Task, T1543.003 Windows Service, T1546.003 WMI Event Subscription.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
