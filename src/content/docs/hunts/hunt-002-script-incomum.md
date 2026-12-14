---
title: "HUNT-002 · Script com download, codificação ou execução incomum"
description: "Há PowerShell ou outro interpretador executando código oculto, baixado ou fora do padrão?"
sidebar:
  label: "HUNT-002 · Script com download, codificação ou execução incomum"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Há PowerShell ou outro interpretador executando código oculto, baixado ou fora do padrão?

## Por que este hunt importa

Interpretador não é sinônimo de ataque. O hunt procura combinação de ocultação, download, execução em memória, pai incomum e comportamento posterior, comparando com administração legítima.

## Ficha rápida

- **Camadas:** Endpoint e servidor
- **Fontes:** EDR/XDR, PowerShell ScriptBlock/Module Logging, AMSI, Proxy/DNS
- **MITRE ATT&CK:** T1059.001 PowerShell, T1105 Ingress Tool Transfer, T1027 Obfuscated Files or Information, T1140 Deobfuscate/Decode Files or Information
- **Dificuldade:** intermediário
- **Janela sugerida:** 7 dias para triagem; 30 dias para baseline por usuário/host
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante já com execução ou acesso administrativo |
| **Behavior** | Usa PowerShell/script para baixar, decodificar e executar código com pouca evidência em disco |
| **Location** | Estações e servidores Windows, especialmente onde script é raro |
| **Evidence** | Comando codificado, download cradle, ScriptBlock, AMSI, rede e filhos do interpretador |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| EDR/XDR | processo, pai, usuário, linha de comando, hash, assinatura, rede, arquivo criado | Árvore e rede ligadas ao mesmo processo | Comando pode ser montado em memória |
| PowerShell logging | ScriptBlock, módulo, transcrição quando aplicável, host | Logging ativo nos ativos críticos | Política pode não cobrir todos os hosts |
| Proxy/DNS | URL/domínio, usuário, host, bytes, categoria, veredito | Correlação temporal com o processo | HTTPS limita payload, mas preserva destino |

## Lógica genérica

```text
interpretadores = PowerShell, cmd, wscript, cscript, mshta e equivalentes
sinais = codificação, download, execução em memória, janela oculta, bypass, caminho raro
pontuar combinação de sinais + raridade de usuário/host/pai
expandir para rede, arquivo, persistência, credencial e movimento lateral
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Inventário de interpretadores

Agrupe por usuário, host, pai, caminho e padrão de comando. Descubra onde script é rotina e onde é exceção.

### 2. Padrões de risco

Procure codificação longa, download, Invoke-Expression e equivalentes, sem tratar palavra isolada como prova.

### 3. Decodificação segura

Decodifique cópia em ambiente isolado, sem executar. Registre URL, comando resultante e indicadores.

### 4. Cadeia posterior

Siga processo filho, arquivo, persistência, acesso a credencial, rede e logons. O script inicial pode ser só o carregador.

## Sinais que aumentam a suspeita

- Download e execução em memória na mesma cadeia
- Pai Office/navegador ou processo não assinado
- Comando longo, codificado e com destino raro
- Acesso a LSASS, descoberta ampla ou movimento lateral depois
- Usuário/host que nunca usa interpretador

## Explicações benignas e como validar

- Script de administração
- Ferramenta de RMM aprovada
- Instalador de software
- Script assinado de repositório corporativo
- Ferramenta de gestão/RMM conhecida
- Administrador executando tarefa registrada
- Instalador que usa PowerShell de forma estável e assinada

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Processo pai
- Usuário
- URL
- Arquivo criado
- Host

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Se houver payload ou segundo estágio, preserve comando/ScriptBlock, isole host, bloqueie destino após escopo e revise credenciais usadas na sessão. Não execute o conteúdo decodificado para testar.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Detecção por combinação ponderada, não por palavra-chave única. Eleve severidade com pai incomum, download, destino raro e comportamento posterior.

**Tuning:** Baseline por grupo: TI, servidores, estações comuns e contas de serviço. Allowlist por assinatura/caminho/origem do script, com revisão periódica.

**Teste em lab:** Em lab, execute script benigno codificado que apenas registra texto e baixe arquivo interno de teste. A regra deve diferenciar isso de download externo com pai incomum.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Ofuscação pode fugir de padrão textual
- Administrador legítimo usa os mesmos recursos
- Logging pode conter dado sensível e exigir minimização
- AMSI e ScriptBlock nem sempre cobrem outros interpretadores

## Referências

- MITRE ATT&CK Enterprise: T1059.001 PowerShell, T1105 Ingress Tool Transfer, T1027 Obfuscated Files or Information, T1140 Deobfuscate/Decode Files or Information.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
