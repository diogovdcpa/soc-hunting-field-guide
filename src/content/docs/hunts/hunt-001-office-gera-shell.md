---
title: "HUNT-001 · Office ou navegador gerando shell/LOLBin"
description: "Documentos ou navegadores estão gerando shells, scripts ou utilitários incomuns?"
sidebar:
  label: "HUNT-001 · Office ou navegador gerando shell/LOLBin"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Documentos ou navegadores estão gerando shells, scripts ou utilitários incomuns?

## Por que este hunt importa

Documento, PDF ou navegador gerando shell, script host ou LOLBin é uma cadeia clássica de acesso inicial. O valor do hunt está em separar macro/automação legítima de execução que baixa, persiste ou comunica para fora.

## Ficha rápida

- **Camadas:** Endpoint e servidor, E-mail e colaboração
- **Fontes:** EDR/XDR, EPP/ePO, E-mail/antispam, Proxy/DNS
- **MITRE ATT&CK:** T1204.002 Malicious File, T1059 Command and Scripting Interpreter, T1203 Exploitation for Client Execution
- **Dificuldade:** iniciante
- **Janela sugerida:** 7 dias para triagem; 30 dias para baseline de pares pai-filho
- **Tempo estimado:** 45 a 90 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante de phishing ou download malicioso |
| **Behavior** | Induz usuário a abrir arquivo que gera shell, script ou utilitário do sistema |
| **Location** | Estações de usuários e servidores com Office/navegador |
| **Evidence** | Par pai-filho raro, linha de comando suspeita, arquivo de origem e rede/persistência seguintes |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| EDR/XDR | host, usuário, processo pai/filho, caminho, hash, assinatura, linha de comando | Árvore de processos completa e relógio sincronizado | Injeção em processo legítimo pode não criar filho |
| EPP/ePO | arquivo, veredito, ação, política, origem | Agente saudável e evento ligado ao host | Veredito limpo não encerra a investigação |
| E-mail/proxy | mensagem, remetente, URL, anexo, download, usuário | Correlação por hash, nome, horário e destinatário | Download pessoal ou mídia removível fica fora |

## Lógica genérica

```text
pais = Office, navegador, leitor de PDF e compactador
filhos = shell, script host, interpretador, LOLBin e instalador incomum
agrupar por pai, filho, caminho, assinatura, usuário e host; ordenar por raridade
enriquecer com origem do arquivo, rede, persistência e outros destinatários
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Candidatos

Liste pares pai-filho e faça stacking. Priorize filho em pasta de usuário, binário não assinado, comando codificado ou download.

### 2. Origem

Volte ao documento/download: mensagem, URL, hash, Mark-of-the-Web quando disponível, remetente e outros destinatários.

### 3. Cadeia de execução

Siga filhos, arquivos criados, registro, tarefa/serviço, injeção e conexões. Não pare no primeiro processo bloqueado.

### 4. Escopo

Procure o mesmo hash, documento, domínio e par pai-filho em outros hosts e usuários.

## Sinais que aumentam a suspeita

- Office gerando PowerShell/cmd/mshta/rundll32/regsvr32 com comando oculto
- Arquivo em Temp/AppData/Downloads executando payload
- Download ou conexão externa logo após abertura
- Documento com macro de remetente externo ou campanha repetida
- Persistência ou roubo de credencial na mesma cadeia

## Explicações benignas e como validar

- Macro corporativa aprovada
- Atualizador legítimo
- Automação de TI documentada
- Macro corporativa assinada e conhecida
- Complemento Office aprovado gerando atualizador
- Navegador abrindo instalador esperado pelo usuário
- Automação de TI com pai, caminho e assinatura estáveis

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Usuário
- Host
- Arquivo
- Hash
- Mensagem
- Domínio

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Se houver payload, C2 ou persistência, preserve documento/hash, isole o host conforme procedimento, bloqueie indicadores após expandir escopo e remova a campanha das caixas. Não apague o arquivo antes de registrar evidência.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Regra por par pai-filho com modificadores de risco: caminho de usuário, comando codificado, download, binário não assinado e rede externa. Severidade maior quando houver origem externa e segundo sinal.

**Tuning:** Allowlist por assinatura, caminho, hash de macro corporativa e grupo de usuários, com expiração. Evite liberar apenas pelo nome do processo filho.

**Teste em lab:** Em lab isolado, use documento de teste controlado que abra um processo inofensivo e confirme árvore, origem e alerta. Teste também macro legítima para medir falso positivo.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- LOLBin também é ferramenta administrativa
- Linha de comando pode vir truncada
- Execução em memória reduz artefato em disco
- Usuário pode renomear binário e mudar caminho

## Referências

- MITRE ATT&CK Enterprise: T1204.002 Malicious File, T1059 Command and Scripting Interpreter, T1203 Exploitation for Client Execution.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
