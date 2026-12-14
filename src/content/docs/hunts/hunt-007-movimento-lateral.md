---
title: "HUNT-007 · Movimento lateral por SMB, RDP, WinRM ou serviço remoto"
description: "Uma conta ou host acessou muitos destinos administrativos em padrão incomum?"
sidebar:
  label: "HUNT-007 · Movimento lateral por SMB, RDP, WinRM ou serviço remoto"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Uma conta ou host acessou muitos destinos administrativos em padrão incomum?

## Por que este hunt importa

Movimento lateral é relação entre origem, conta, protocolo e destino. Um logon remoto isolado pode ser suporte; fan-out para servidores, admin share e execução remota mudam a leitura.

## Ficha rápida

- **Camadas:** Endpoint e servidor, Identidade, Rede e acesso remoto
- **Fontes:** AD/IdP, EDR/XDR, Firewall/NDR, VPN/ZTNA, Inventário de ativos
- **MITRE ATT&CK:** T1021.001 Remote Desktop Protocol, T1021.002 SMB/Windows Admin Shares, T1021.006 Windows Remote Management, T1569.002 Service Execution, T1570 Lateral Tool Transfer
- **Dificuldade:** intermediário
- **Janela sugerida:** 24 horas para expansão ativa; 7 a 30 dias para grafo e baseline
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante com credencial ou host comprometido |
| **Behavior** | Usa RDP, SMB, WinRM ou serviço remoto para alcançar novos hosts |
| **Location** | Rede interna, servidores e ativos críticos |
| **Evidence** | Grafo incomum, conta fora do baseline, transferência e execução no destino |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| Identidade | conta, origem, destino, tipo de logon, sucesso/falha, sessão | Origem e destino normalizados | NAT e jump host escondem origem real |
| EDR/XDR | processo remoto, serviço, arquivo, comando, usuário | Execução no destino ligada ao logon | Host sem agente vira ponto cego |
| Rede/NDR | origem, destino, porta/protocolo, bytes, horário | Visibilidade leste-oeste relevante | Criptografia limita conteúdo, não relação |

## Lógica genérica

```text
grafo = origem → conta/protocolo → destino
priorizar fan-out, destino crítico, conta dormente e horário incomum
correlacionar admin share, cópia de arquivo, serviço/tarefa e processo remoto
expandir para trás até primeiro host e para frente até impacto
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Grafo de acesso

Agrupe por origem, conta e protocolo. Compare com jump hosts, scanner, backup e suporte legítimo.

### 2. Primeiro salto

Encontre a origem mais antiga e como a conta foi obtida ou usada. Não comece pelo destino mais barulhento.

### 3. Execução no destino

Procure serviço, tarefa, processo, arquivo copiado e comandos após logon.

### 4. Escopo

Expanda todos os destinos da conta/origem e todos os usuários que acessaram destinos comprometidos.

## Sinais que aumentam a suspeita

- Estação acessando muitos servidores em pouco tempo
- Admin share seguido de serviço/processo remoto
- Conta privilegiada/dormente fora do padrão
- Destino crítico sem relação com função da origem
- Transferência de ferramenta e execução imediata

## Explicações benignas e como validar

- Administração remota aprovada
- Scanner de vulnerabilidade
- Backup ou inventário
- Jump host de suporte com sessão registrada
- Scanner de vulnerabilidade autorizado
- Backup/monitoramento com conta e destinos estáveis
- Administrador em janela de mudança

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Conta
- Host origem
- Host destino
- Protocolo
- Serviço

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Contenha em etapas para não perder escopo: preserve grafo, restrinja conta/sessões, isole origem e destinos confirmados e bloqueie protocolo apenas com impacto avaliado. Revise credenciais expostas nos hosts.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Correlação de fan-out, destino crítico, conta rara e execução remota. Um logon RDP isolado deve ter severidade menor que SMB + serviço + arquivo novo.

**Tuning:** Baseline por função: suporte, backup, scanner, servidores de gestão e administradores. Exceção por origem/conta/destino, nunca só por protocolo.

**Teste em lab:** Em lab com dois hosts, faça acesso administrativo benigno, cópia para share e criação de serviço de teste. Valide grafo e alerta composto.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Administração legítima se parece com ataque
- Falta de telemetria leste-oeste limita grafo
- Conta compartilhada reduz atribuição
- Atacante lento pode ficar abaixo de fan-out

## Referências

- MITRE ATT&CK Enterprise: T1021.001 Remote Desktop Protocol, T1021.002 SMB/Windows Admin Shares, T1021.006 Windows Remote Management, T1569.002 Service Execution, T1570 Lateral Tool Transfer.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
