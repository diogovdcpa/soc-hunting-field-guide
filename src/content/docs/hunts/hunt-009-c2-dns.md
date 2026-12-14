---
title: "HUNT-009 · Destino raro, beaconing ou DNS incomum"
description: "Hosts mantêm comunicação periódica ou consultas DNS compatíveis com C2/túnel?"
sidebar:
  label: "HUNT-009 · Destino raro, beaconing ou DNS incomum"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Hosts mantêm comunicação periódica ou consultas DNS compatíveis com C2/túnel?

## Por que este hunt importa

Beaconing, destino raro e DNS incomum são sinais, não veredito. O hunt combina periodicidade, estrutura da consulta, processo origem, reputação e comportamento do host.

## Ficha rápida

- **Camadas:** Rede e acesso remoto, Endpoint e servidor, Navegador, web e SaaS
- **Fontes:** DNS resolver, Proxy/firewall, NDR, EDR/XDR, Threat intelligence
- **MITRE ATT&CK:** T1071.001 Web Protocols, T1071.004 DNS, T1048.003 Exfiltration Over Unencrypted/Obfuscated Non-C2 Protocol, T1568 Dynamic Resolution, T1573 Encrypted Channel
- **Dificuldade:** avançado
- **Janela sugerida:** 7 dias para destino raro; 30 dias para beaconing e baseline
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Malware ou operador com implante ativo |
| **Behavior** | Comunica-se periodicamente ou codifica dados em DNS/web |
| **Location** | Estações e servidores com saída para internet |
| **Evidence** | Destino raro, intervalos regulares, consultas longas, processo incomum e bytes consistentes |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| DNS | host, consulta, tipo, resposta, horário, tamanho, NXDOMAIN | Resolver interno cobre o parque | DoH/DoT pode fugir do resolver |
| Proxy/firewall/NDR | host, destino, porta, bytes, duração, categoria, TLS/SNI quando houver | Fluxo ligado ao host e horário | CDN mistura destinos legítimos e maliciosos |
| EDR/XDR | processo, usuário, caminho, assinatura, conexão | Conexão atribuída a processo | Processo injetado pode parecer legítimo |

## Lógica genérica

```text
destinos raros por host/usuário/processo e idade/reputação
beaconing = intervalos repetidos com baixa variação, mesmo com jitter
DNS = comprimento, entropia, subdomínios únicos, tipo TXT/NULL e NXDOMAIN
pontuar destino + processo + periodicidade + estrutura + comportamento do host
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Destinos candidatos

Faça stacking por domínio/IP/processo. Separe atualização, telemetria, CDN e segurança conhecida.

### 2. Tempo e volume

Analise intervalos, duração, bytes de ida/volta e horário. Regularidade perfeita não é requisito; jitter também comunica.

### 3. Estrutura DNS/web

Inspecione subdomínios, comprimento, entropia, tipo de registro, URI e user-agent quando disponível.

### 4. Processo e host

Atribua ao processo, pai, usuário, arquivo e outros sinais do host. Expanda domínio/processo para o parque.

## Sinais que aumentam a suspeita

- Processo não assinado falando com domínio raro e novo
- Consultas longas/únicas com muitos subdomínios
- TXT/NULL incomum ou NXDOMAIN em sequência
- Intervalos regulares fora do horário de uso
- Destino direto por IP sem DNS e sem justificativa

## Explicações benignas e como validar

- Telemetria de software
- CDN e serviços cloud
- Atualização ou licença
- Telemetria/atualização de software conhecido
- Consulta de reputação feita por ferramenta de segurança
- CDN/serviço SaaS com processo e usuário esperados
- Prefetch de navegador sem processo suspeito associado

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Domínio
- IP
- Processo
- Usuário
- Host
- Periodicidade

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Mapeie outros hosts antes de bloquear, salvo risco imediato. Bloqueie domínio/IP, isole host com processo suspeito e preserve consultas/fluxos. Não conclua exfiltração só por entropia.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Score composto: raridade, idade do domínio, periodicidade, estrutura DNS, processo e bytes. Entropia isolada gera ruído e não deve alertar sozinha.

**Tuning:** Baseline por processo/serviço e categoria. Allowlist por domínio + processo + grupo de hosts, com revisão porque CDN e domínio podem mudar de dono.

**Teste em lab:** Use logs sintéticos de beacon com jitter e consultas DNS longas em lab. Valide score e falso positivo com telemetria legítima simulada.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- DoH e VPN reduzem visibilidade
- CDN e SaaS escondem destino final
- Jitter e comunicação sob demanda quebram periodicidade
- Reputação pode atrasar para domínio novo

## Referências

- MITRE ATT&CK Enterprise: T1071.001 Web Protocols, T1071.004 DNS, T1048.003 Exfiltration Over Unencrypted/Obfuscated Non-C2 Protocol, T1568 Dynamic Resolution, T1573 Encrypted Channel.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
