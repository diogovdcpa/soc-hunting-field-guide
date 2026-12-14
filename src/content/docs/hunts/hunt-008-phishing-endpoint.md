---
title: "HUNT-008 · Phishing entregue até o endpoint"
description: "Mensagens entregues geraram clique, anexo executado ou conexão suspeita?"
sidebar:
  label: "HUNT-008 · Phishing entregue até o endpoint"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Mensagens entregues geraram clique, anexo executado ou conexão suspeita?

## Por que este hunt importa

Phishing entregue não é igual a comprometimento. O hunt separa entrega, abertura/clique, download, execução e roubo de credencial, expandindo a campanha inteira.

## Ficha rápida

- **Camadas:** E-mail e colaboração, Endpoint e servidor, Navegador, web e SaaS
- **Fontes:** Antispam/SEG, Mailbox audit, Proxy/DNS, EDR/XDR, IdP/OAuth
- **MITRE ATT&CK:** T1566.001 Spearphishing Attachment, T1566.002 Spearphishing Link, T1204.001 Malicious Link, T1204.002 Malicious File
- **Dificuldade:** intermediário
- **Janela sugerida:** 7 dias para campanha; 30 dias para remetente/domínio e reincidência
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante externo |
| **Behavior** | Entrega link/anexo que leva a execução, credencial ou consentimento OAuth |
| **Location** | Caixas de usuários, navegador, endpoint e IdP |
| **Evidence** | Mensagem entregue, clique/download, processo ou logon posterior e outros destinatários |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| Antispam/SEG | message-id, remetente, domínio, autenticação, URL, anexo, veredito, destinatários | Trace de entrega completo | E-mail interno comprometido pode passar como legítimo |
| Proxy/DNS/URL click | usuário, host, URL final, categoria, horário, bytes | Clique ligado ao destinatário | Dispositivo pessoal pode ficar fora |
| EDR/IdP | arquivo, processo, logon, MFA, consentimento, regra de caixa | Execução/sessão ligada ao usuário | Roubo de credencial pode aparecer só no IdP |

## Lógica genérica

```text
campanha = remetente, domínio, assunto, URL, hash e infraestrutura
destinatários entregues → clique/download → execução/logon/consentimento
priorizar quem interagiu e quem tem privilégio ou acesso sensível
expandir variantes da campanha, não só message-id
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Campanha

Agrupe mensagens por infraestrutura e conteúdo. Inclua variantes com assunto/remetente diferentes.

### 2. Entrega e interação

Separe bloqueado, entregue, aberto quando houver, clicado, baixado e executado. Não trate abertura como prova de clique.

### 3. Endpoint e identidade

Siga arquivo/processo/rede e também logon, MFA, OAuth, regra de encaminhamento e mudança de recuperação.

### 4. Remediação e escopo

Remova mensagens, bloqueie URL/domínio/hash após mapear destinatários e confirme quem ainda pode interagir.

## Sinais que aumentam a suspeita

- Domínio parecido, autenticação falha e urgência/ameaça
- Anexo HTML/ISO/IMG/script ou documento com macro
- Clique seguido de download, processo ou página de credencial
- Logon novo, consentimento OAuth ou regra de caixa após clique
- Destinatário privilegiado ou financeiro interagiu

## Explicações benignas e como validar

- Campanha interna de conscientização
- Newsletter legítima
- Compartilhamento esperado
- Simulação de conscientização aprovada
- Newsletter/marketing com infraestrutura estável
- Compartilhamento legítimo confirmado pelo remetente por outro canal

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Mensagem
- Remetente
- URL
- Anexo
- Destinatário
- Host

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Purgue a campanha, bloqueie indicadores, isole endpoint com execução e revogue sessões/troque senha se houver credencial. Preserve cabeçalhos e message-id antes da remoção.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Correlação entrega + clique/download + processo/logon/consentimento. Alerta de campanha quando vários destinatários receberem infraestrutura rara.

**Tuning:** Allowlist de simulação e remetentes transacionais com domínio/infraestrutura, não só nome exibido. Meça clique e comprometimento separadamente.

**Teste em lab:** Use cabeçalhos e logs sintéticos ou simulação aprovada. Valide agrupamento de campanha, lista de destinatários e correlação com clique/logon.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Reescrita de URL pode mudar destino final
- Clique em celular pessoal pode não ser visível
- Anexo pode detonar tardiamente
- Conta interna comprometida exige outro caminho de investigação

## Referências

- MITRE ATT&CK Enterprise: T1566.001 Spearphishing Attachment, T1566.002 Spearphishing Link, T1204.001 Malicious Link, T1204.002 Malicious File.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
