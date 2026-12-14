---
title: "HUNT-005 · Novo administrador ou grupo privilegiado alterado"
description: "Quem ganhou privilégio, quem concedeu e esse acesso foi usado depois?"
sidebar:
  label: "HUNT-005 · Novo administrador ou grupo privilegiado alterado"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Quem ganhou privilégio, quem concedeu e esse acesso foi usado depois?

## Por que este hunt importa

Novo administrador pode ser provisionamento normal ou persistência. O hunt liga quem concedeu, quem recebeu, aprovação, prazo e primeiro uso do privilégio.

## Ficha rápida

- **Camadas:** Identidade, Cloud e plataforma
- **Fontes:** AD, Entra ID/IdP, PAM/PIM, Cloud IAM, IAM/HR/chamados
- **MITRE ATT&CK:** T1098 Account Manipulation, T1136 Create Account, T1078 Valid Accounts
- **Dificuldade:** iniciante
- **Janela sugerida:** 7 dias para triagem; 30 a 90 dias para contas dormentes e privilégio antigo
- **Tempo estimado:** 45 a 90 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante com conta privilegiada ou processo de IAM abusado |
| **Behavior** | Cria conta ou concede grupo/papel para manter acesso e elevar privilégio |
| **Location** | AD, IdP, PAM e cloud |
| **Evidence** | Mudança privilegiada sem aprovação, conta dormente/externa e uso sensível posterior |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| AD/IdP/PAM | ator, alvo, grupo/papel, ação, horário, origem, sessão | Mudança privilegiada auditada | Grupo aninhado esconde privilégio efetivo |
| Cloud IAM | ator, política/papel, recurso, chave, origem | Auditoria de control plane completa | Papel herdado pode não aparecer como concessão direta |
| IAM/HR/chamado | solicitante, aprovador, justificativa, prazo, dono | Chamado ligado à conta e ao privilégio | Aprovação genérica sem escopo |

## Lógica genérica

```text
eventos = criação de conta, grupo privilegiado, papel, chave e delegação
enriquecer com ator, aprovação, prazo, dono e privilégio efetivo
priorizar sem chamado, ator raro, alvo dormente/externo e uso imediato
revisar privilégio antigo sem uso ou sem dono
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Mudança

Liste concessões e criações. Resolva grupo aninhado e papel herdado para saber o privilégio real.

### 2. Legitimidade

Valide solicitante, aprovador, chamado, prazo e canal usado. Automação de IAM precisa ter identidade própria.

### 3. Primeiro uso

Procure logon, criação de chave, mudança de política, acesso a dado e nova concessão feita pelo alvo.

### 4. Higiene

Revise contas privilegiadas dormentes, sem MFA, sem dono e com acesso permanente que deveria ser temporário.

## Sinais que aumentam a suspeita

- Concessão fora de mudança ou por ator incomum
- Conta nova/dormente recebendo privilégio alto
- Uso sensível minutos após concessão
- Sem MFA, sem dono ou sem prazo
- Ator concede privilégio a si mesmo ou a conta que controla

## Explicações benignas e como validar

- Provisionamento aprovado
- Acesso emergencial registrado
- Automação de IAM
- Provisionamento aprovado com prazo e dono
- Acesso emergencial registrado e revogado
- Automação IAM conhecida com identidade e padrão estáveis

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Conta criada
- Quem concedeu
- Grupo/papel
- Chamado
- Primeiro uso

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Preserve a mudança, suspenda/remova privilégio indevido, revogue sessões/chaves e revise ações do ator e do alvo. Não apague a conta antes de registrar identificadores e relações.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Alerta para concessão privilegiada sem chamado integrado, ator raro, alvo dormente/externo ou uso sensível logo depois. Inclua privilégio efetivo, não só grupo direto.

**Tuning:** Integre chamado e janela de mudança. Allowlist de automação por identidade, origem e tipo de concessão, com revisão periódica.

**Teste em lab:** Em lab, conceda grupo privilegiado, use a conta e remova. O alerta deve mostrar ator, alvo, privilégio efetivo e primeiro uso.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Aprovação pode existir fora do sistema
- Privilégio herdado é difícil de resolver
- Conta de serviço pode ter uso legítimo raro
- Remoção rápida sem evidência prejudica investigação

## Referências

- MITRE ATT&CK Enterprise: T1098 Account Manipulation, T1136 Create Account, T1078 Valid Accounts.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
