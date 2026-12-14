---
title: "HUNT-011 · Exploração no WAF seguida de atividade no servidor"
description: "Uma requisição exploratória teve sucesso e gerou processo, arquivo ou conexão no servidor?"
sidebar:
  label: "HUNT-011 · Exploração no WAF seguida de atividade no servidor"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Uma requisição exploratória teve sucesso e gerou processo, arquivo ou conexão no servidor?

## Por que este hunt importa

WAF bloquear muito não significa comprometimento; WAF deixar passar uma requisição certa pode significar. O hunt liga padrão de exploração, resposta da aplicação e comportamento do servidor.

## Ficha rápida

- **Camadas:** Aplicação e API, Endpoint e servidor, Rede e acesso remoto
- **Fontes:** WAF, Logs de aplicação, EDR/XDR de servidor, FIM, Inventário de vulnerabilidades
- **MITRE ATT&CK:** T1190 Exploit Public-Facing Application, T1505.003 Web Shell, T1059 Command and Scripting Interpreter
- **Dificuldade:** avançado
- **Janela sugerida:** 24 horas para exploração ativa; 7 a 30 dias para campanha e baseline
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante externo |
| **Behavior** | Explora aplicação exposta e tenta executar comando, ler arquivo ou instalar web shell |
| **Location** | Aplicação/API pública e servidor de origem |
| **Evidence** | Payload de exploração, resposta anômala, processo filho, arquivo novo e conexão de saída |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| WAF/CDN | IP, método, URI, payload resumido, regra, ação, status, request-id | Request-id ou horário/URI para correlação | CDN pode esconder IP e payload |
| Aplicação | rota, usuário/sessão, status, erro, tempo, objeto acessado | Log de aplicação ligado à requisição | Erro genérico esconde sucesso parcial |
| Servidor | processo do serviço, filhos, arquivo, FIM, rede, usuário | EDR/FIM no servidor de origem | Container efêmero pode perder artefato |

## Lógica genérica

```text
candidatos = padrão de exploração ou sequência de sondagem no WAF
correlacionar com status/resposta da aplicação por request-id, URI e tempo
priorizar sucesso provável + processo filho, arquivo novo ou saída de rede
expandir IP, URI, payload, aplicação e outros servidores
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Requisição

Classifique sondagem, exploração e falso positivo. Observe sequência, não só uma assinatura.

### 2. Resultado na aplicação

Verifique status, tamanho/tempo de resposta, erro, autenticação e objeto acessado. 200 não prova exploração; 500 não prova falha segura.

### 3. Servidor

Procure filho do processo web, shell, arquivo novo/alterado, tarefa/serviço e conexão externa.

### 4. Escopo

Expanda para outras aplicações, IPs, payloads e período anterior. Verifique vulnerabilidade e exposição da versão.

## Sinais que aumentam a suspeita

- Payload de RCE/traversal/SSRF seguido de resposta anômala
- Processo web gerando shell ou utilitário
- Arquivo executável novo em diretório web
- Servidor conectando para destino raro
- Leitura de configuração/credencial ou acesso a metadados cloud

## Explicações benignas e como validar

- Teste de segurança autorizado
- Scanner aprovado
- Erro de aplicação sem exploração
- Scanner autorizado com escopo e janela
- WAF marcando entrada legítima complexa
- Teste de QA/desenvolvimento identificado
- Sondagem genérica bloqueada sem efeito no servidor

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- IP
- URI
- Sessão
- Servidor
- Processo
- Arquivo

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Preserve logs e snapshot quando aplicável, bloqueie origem/padrão no WAF, isole servidor comprometido e rotacione segredos expostos. Não corrija a aplicação apagando evidência antes do registro.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Correlação WAF exploração + resposta anômala + comportamento de servidor. Assinatura de WAF isolada deve ser triagem, não incidente automático.

**Tuning:** Separe scanner, rota, aplicação e regra. Ajuste por falso positivo real e monitore bypass, não apenas volume bloqueado.

**Teste em lab:** Em staging autorizado, envie sondagem inofensiva e simule arquivo/processo de teste. Valide correlação WAF → aplicação → servidor.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- Payload criptografado ou codificado reduz leitura
- Log sem request-id dificulta correlação
- Zero-day pode não ter assinatura
- WAF na borda não vê tráfego que chega direto à origem

## Referências

- MITRE ATT&CK Enterprise: T1190 Exploit Public-Facing Application, T1505.003 Web Shell, T1059 Command and Scripting Interpreter.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
