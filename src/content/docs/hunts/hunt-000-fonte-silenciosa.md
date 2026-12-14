---
title: "HUNT-000 · Fonte silenciosa ou telemetria degradada"
description: "Quais fontes, ativos ou usuários pararam de enviar telemetria útil sem que o SOC percebesse?"
sidebar:
  label: "HUNT-000 · Fonte silenciosa ou telemetria degradada"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Quais fontes, ativos ou usuários pararam de enviar telemetria útil sem que o SOC percebesse?

## Por que este hunt importa

Este é o hunt de fundação. Ele não procura primeiro o atacante; procura o ponto cego que faria todos os outros hunts concluírem errado. Deve rodar antes de qualquer resultado negativo importante e sempre que houver queda de volume, troca de coletor ou incidente em ativo crítico.

## Ficha rápida

- **Camadas:** Operação e resposta, Endpoint e servidor, Identidade, Rede e acesso remoto
- **Fontes:** SIEM/XDR, Inventário/CMDB, Saúde de agente/coletor, Calendário de mudanças
- **MITRE ATT&CK:** TA0005 Defense Evasion, T1562 Impair Defenses
- **Dificuldade:** iniciante
- **Janela sugerida:** Últimas 24 horas para operação; 7 a 30 dias para baseline
- **Tempo estimado:** 30 a 60 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante, falha operacional ou mudança mal executada |
| **Behavior** | Interrompe, atrasa ou degrada agente, coletor, API, parse ou retenção |
| **Location** | Fontes críticas de endpoint, identidade, rede, e-mail, WAF e cloud |
| **Evidence** | Ativo esperado sem evento, último evento antigo, volume fora do baseline e campos críticos vazios |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| Inventário/CMDB | ativo, dono, criticidade, ambiente, fonte esperada, status | Ativo novo aparece no inventário em prazo conhecido | Inventário desatualizado cria falso silêncio |
| SIEM/XDR | fonte, ativo, primeiro/último evento, volume, atraso, erro de parse | Heartbeat e volume por fonte dentro do baseline | Amostragem e agregação escondem perda parcial |
| Agente/coletor/API | versão, último contato, fila, erro, certificado, limite de API | Contato recente e fila sem crescimento anormal | Agente vivo não garante evento útil no SIEM |
| Mudanças | janela, responsável, ativos, coletor, rollback | Mudança ligada aos ativos afetados | Mudança emergencial sem registro |

## Lógica genérica

```text
esperado = inventário de ativos × fontes obrigatórias por tipo/criticidade
observado = último evento, volume e qualidade por ativo/fonte na janela
candidatos = esperado sem observado OU volume < baseline OU parse degradado
priorizar por criticidade, tempo de silêncio, número de ativos e fonte compartilhada
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Inventário esperado

Monte a lista de ativos e fontes obrigatórias. Separe estação, servidor, controlador de domínio, firewall, WAF, conta cloud e aplicação crítica. Não trate ativo desligado como saudável sem evidência.

### 2. Silêncio e atraso

Calcule último evento e atraso por ativo/fonte. Ordene por criticidade e maior silêncio. Agrupe por coletor, sub-rede, conta cloud e versão de agente para achar causa comum.

### 3. Degradação de qualidade

Compare volume com baseline por dia/hora e amostre campos críticos. Fonte que continua enviando evento vazio, sem usuário/host ou com parse quebrado também está degradada.

### 4. Impacto no SOC

Liste alertas, regras e hunts que dependem da fonte. Defina período cego e procure evidência alternativa em outra camada antes de encerrar investigações do período.

## Sinais que aumentam a suspeita

- Ativo crítico sem evento além do limite definido
- Várias fontes do mesmo coletor silenciosas ao mesmo tempo
- Agente de segurança parado, removido ou com proteção desativada
- Volume cai e erros de parse sobem após mudança
- Silêncio coincide com alerta, logon suspeito ou manutenção não registrada

## Explicações benignas e como validar

- Janela de manutenção
- Ativo desativado sem baixa no inventário
- Mudança de coletor ou fuso horário
- Manutenção aprovada com janela e rollback
- Ativo desativado com baixa formal pendente
- Fonte naturalmente esparsa, como equipamento que só gera evento em falha
- Atraso conhecido de API dentro do limite documentado

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Ativo
- Fonte
- Coletor
- Último evento
- Dono do ativo

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Não isole host só por silêncio. Abra incidente de visibilidade, restaure coleta, preserve logs locais antes que rotacionem e trate o período cego como escopo de investigação. Se houver sinal de adulteração do agente, escale para IR.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Alerta de ausência por criticidade: por exemplo, fonte crítica sem evento em 15 a 60 minutos, estação em 24 horas e fonte esparsa por heartbeat, sempre ajustando ao ambiente. Combine ausência, queda de volume e erro de parse.

**Tuning:** Allowlist somente com dono, motivo e expiração. Separe ativo desligado, manutenção e fonte esparsa. Meça falsos positivos por causa raiz, não só por ativo.

**Teste em lab:** Em lab, pare um agente/coletor, quebre um parse sintético e atrase uma API. O alerta deve indicar ativo, fonte, último evento, período cego e dependências afetadas.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Inventário ruim limita a conclusão
- Heartbeat não prova qualidade do evento
- Retenção curta pode apagar a evidência do período cego
- Fuso horário e relógio do ativo podem simular atraso

## Referências

- MITRE ATT&CK Enterprise: TA0005 Defense Evasion, T1562 Impair Defenses.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
