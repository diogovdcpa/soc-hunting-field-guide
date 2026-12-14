---
title: "HUNT-003 · Acesso suspeito ao LSASS"
description: "Algum processo incomum acessou a memória do LSASS ou gerou material de credencial?"
sidebar:
  label: "HUNT-003 · Acesso suspeito ao LSASS"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Algum processo incomum acessou a memória do LSASS ou gerou material de credencial?

## Por que este hunt importa

Acesso ao LSASS pode ser rotina de proteção ou roubo de credencial. A decisão depende de quem acessou, com qual permissão, de onde veio o processo e o que aconteceu com as contas depois.

## Ficha rápida

- **Camadas:** Endpoint e servidor, Identidade
- **Fontes:** EDR/XDR, Sysmon/Windows, AD/Entra ID, PAM
- **MITRE ATT&CK:** T1003.001 OS Credential Dumping: LSASS Memory
- **Dificuldade:** intermediário
- **Janela sugerida:** 7 dias para triagem; 30 dias para baseline de processos que acessam LSASS
- **Tempo estimado:** 45 a 90 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante com privilégio local ou ferramenta de pós-exploração |
| **Behavior** | Abre a memória do LSASS ou gera dump para extrair material de credencial |
| **Location** | Estações e servidores Windows com logons relevantes |
| **Evidence** | Processo origem raro, máscara de acesso, dump, ferramenta e reutilização de conta |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| EDR/XDR | processo origem/alvo, caminho, assinatura, usuário, host, ação | Telemetria de acesso a processo ativa | Alguns acessos de kernel podem não aparecer |
| Sysmon/Windows | Event ID 10, GrantedAccess, CallTrace quando houver, criação de arquivo | Configuração cobre LSASS sem excesso de ruído | Máscara sozinha não prova dumping |
| Identidade | logons, grupos, sessões, uso posterior da conta | Correlação por conta e horário | Reuso pode ocorrer dias depois |

## Lógica genérica

```text
alvo = lsass.exe
candidatos = processo origem fora do baseline de segurança/backup/forense
priorizar máscara ampla, caminho de usuário, não assinado, dump e logon posterior
expandir para contas logadas no host e destinos acessados depois
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Baseline de acesso

Liste quem normalmente acessa o LSASS por host e função. EDR, antivírus, backup e forense precisam de identidade verificável, não só nome.

### 2. Acesso suspeito

Inspecione origem, pai, assinatura, caminho, usuário, GrantedAccess e horário. Máscaras com leitura de memória merecem atenção, mas não fecham diagnóstico.

### 3. Dump e ferramenta

Procure arquivo .dmp, compactação, exclusão, upload e processo conhecido de coleta. Relacione criação ao mesmo usuário/host.

### 4. Uso de credencial

Identifique contas logadas e procure logons, serviços, tarefas e acessos administrativos posteriores em outros hosts.

## Sinais que aumentam a suspeita

- Processo não assinado em pasta de usuário acessando LSASS
- Dump criado, compactado ou enviado após o acesso
- Ferramenta de coleta ou comando de dump na cadeia
- Conta privilegiada logada no host e usada depois em destino raro
- Proteção de credencial desativada antes do acesso

## Explicações benignas e como validar

- EDR ou antivírus
- Coleta forense autorizada
- Diagnóstico feito por administrador
- EDR/antivírus assinado e esperado
- Coleta forense autorizada e registrada
- Backup/diagnóstico com processo e janela conhecidos
- Acesso limitado sem dump nem uso posterior, após validação

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Processo origem
- Usuário
- Host
- Arquivo dump
- Logons seguintes

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Trate como incidente quando houver dump, ferramenta ou reuso. Preserve evidência, isole host, force troca/revogação de credenciais e sessões conforme IR e procure movimento lateral. Não reinicie antes de decidir sobre memória volátil.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Alerta para origem fora da allowlist verificada acessando LSASS, com severidade maior se houver dump, caminho de usuário ou logon posterior incomum.

**Tuning:** Allowlist por assinatura, caminho, hash/versionamento do agente e grupo de hosts. Revisar após atualização de EDR/backup para não liberar nome genérico.

**Teste em lab:** Somente em lab isolado e autorizado, simule acesso controlado ou use dataset sintético. Valide alerta, contexto de contas e ausência de falso positivo do EDR.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Credential Guard muda o que pode ser extraído
- Acesso legítimo de segurança é frequente
- Atacante pode usar outra técnica de credencial
- Sem telemetria de processo, o hunt fica inconclusivo

## Referências

- MITRE ATT&CK Enterprise: T1003.001 OS Credential Dumping: LSASS Memory.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
