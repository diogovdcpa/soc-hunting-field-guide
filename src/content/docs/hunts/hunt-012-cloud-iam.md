---
title: "HUNT-012 · Cloud: chave, papel privilegiado, log desativado ou storage público"
description: "Mudanças de identidade ou exposição em cloud criaram caminho de acesso indevido?"
sidebar:
  label: "HUNT-012 · Cloud: chave, papel privilegiado, log desativado ou storage público"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Mudanças de identidade ou exposição em cloud criaram caminho de acesso indevido?

## Por que este hunt importa

Na cloud, uma chamada de API pode criar persistência, abrir dado e apagar visibilidade. O hunt liga ator, mudança, aprovação/automação e uso posterior do recurso.

## Ficha rápida

- **Camadas:** Cloud e plataforma, Identidade, Dados e backup
- **Fontes:** CloudTrail/Azure Activity/GCP Audit, IAM/CIEM, CSPM, IdP, Logs de storage/dados
- **MITRE ATT&CK:** T1078.004 Cloud Accounts, T1098.001 Additional Cloud Credentials, T1098.003 Additional Cloud Roles, T1562.008 Disable Cloud Logs, T1530 Data from Cloud Storage Object
- **Dificuldade:** intermediário
- **Janela sugerida:** 24 horas para mudança crítica; 7 a 30 dias para baseline de ator/recurso
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante com credencial cloud ou insider |
| **Behavior** | Cria chave/papel, desativa log ou expõe storage para persistir e acessar dados |
| **Location** | Contas, assinaturas e projetos cloud |
| **Evidence** | API sensível por ator raro, recurso exposto, log desativado e uso posterior |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| Auditoria cloud | ator, ação, recurso, origem, resultado, horário, sessão/chave | Control plane auditado em todas as contas/regiões | Data plane pode exigir log adicional e custo |
| IAM/CIEM | papel efetivo, política, dono, último uso, MFA, federação | Privilégio real resolvido | Política herdada e condição complexa |
| CSPM/storage | exposição pública, criptografia, snapshot, compartilhamento | Mudança de exposição detectada | Estado atual não mostra quem abriu e fechou |

## Lógica genérica

```text
ações sensíveis = chave, papel, política, log, rede, storage/snapshot público
enriquecer com ator, pipeline/IaC, aprovação, origem e privilégio
priorizar ator raro, recurso crítico e uso logo após mudança
expandir contas/regiões e dados acessados
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Mudança sensível

Liste criação de chave, concessão, política, desativação de log e exposição pública.

### 2. Legitimidade

Valide pipeline/IaC, chamado, ator humano/serviço, origem e janela. Automação precisa ter identidade própria.

### 3. Uso posterior

Procure autenticação com nova chave/papel, leitura de storage, snapshot, compartilhamento e novas mudanças.

### 4. Exposição e escopo

Determine período público, dados envolvidos, outras contas/regiões e se log foi interrompido.

## Sinais que aumentam a suspeita

- Log de auditoria desativado ou trilha alterada
- Nova chave para usuário privilegiado fora de pipeline
- Storage/snapshot tornado público
- Ator raro assumindo papel alto em região incomum
- Leitura/compartilhamento de dados logo após concessão

## Explicações benignas e como validar

- Deploy automatizado
- Mudança aprovada
- Conta de serviço conhecida
- Pipeline IaC conhecido com mudança aprovada
- Break-glass registrado e revogado
- Teste em conta sandbox isolada
- Automação de segurança corrigindo exposição

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Ator
- Recurso
- Papel
- Chave
- Origem
- Mudança

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Desative chave/papel indevido, restaure logging, torne recurso privado, revogue sessões e preserve trilha/estado. Avalie rotação de segredos e exposição de dados antes de apagar recurso.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Alerta para API sensível por ator fora de pipeline, sem aprovação ou seguida de uso. Desativar log e expor storage devem ter severidade alta por padrão.

**Tuning:** Allowlist por identidade de pipeline, repositório, conta e tipo de mudança. Não libere ação sensível só porque veio de IP corporativo.

**Teste em lab:** Em conta sandbox, crie chave, altere papel, exponha objeto de teste e desative log controlado. Valide alerta, ator e restauração.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Consistência eventual atrasa estado
- Log de dados pode estar desligado por custo
- Política efetiva é complexa
- Credencial vazada pode parecer usuário legítimo

## Referências

- MITRE ATT&CK Enterprise: T1078.004 Cloud Accounts, T1098.001 Additional Cloud Credentials, T1098.003 Additional Cloud Roles, T1562.008 Disable Cloud Logs, T1530 Data from Cloud Storage Object.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
