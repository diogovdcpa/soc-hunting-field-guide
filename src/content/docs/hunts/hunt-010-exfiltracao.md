---
title: "HUNT-010 · Coleta, compactação e upload"
description: "Dados foram coletados ou compactados e depois enviados para fora?"
sidebar:
  label: "HUNT-010 · Coleta, compactação e upload"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Dados foram coletados ou compactados e depois enviados para fora?

## Por que este hunt importa

Upload grande pode ser backup, entrega ao cliente ou exfiltração. O hunt procura sequência: acesso incomum a dado, coleta/compactação, destino raro e usuário fora do baseline.

## Ficha rápida

- **Camadas:** Endpoint e servidor, Dados e backup, Navegador, web e SaaS, Rede e acesso remoto
- **Fontes:** EDR/XDR, DLP/CASB, Proxy/firewall, E-mail/cloud audit, Classificação de dados
- **MITRE ATT&CK:** T1005 Data from Local System, T1039 Data from Network Shared Drive, T1560.001 Archive via Utility, T1048 Exfiltration Over Alternative Protocol, T1567.002 Exfiltration to Cloud Storage
- **Dificuldade:** intermediário
- **Janela sugerida:** 7 dias para sequência; 30 dias para baseline de volume por usuário/destino
- **Tempo estimado:** 60 a 120 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante ou insider com acesso a dados |
| **Behavior** | Coleta, compacta e envia dados para destino externo ou conta pessoal |
| **Location** | Endpoint, compartilhamentos, e-mail e SaaS/cloud |
| **Evidence** | Leitura em massa, arquivo compactado, upload raro e classificação sensível |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| EDR/XDR | usuário, host, arquivo, processo, compactador, destino, bytes | Arquivo e processo ligados ao upload | Arquivo criptografado limita conteúdo |
| DLP/CASB/proxy | destino, conta/tenant, categoria, volume, política, ação | Upload atribuído a usuário/host | SaaS pessoal pode usar domínio legítimo |
| Dados | dono, classificação, compartilhamento, sensibilidade | Dado crítico identificado | Sem classificação, impacto fica incerto |

## Lógica genérica

```text
sequência = acesso/coletar → compactar/renomear → enviar
comparar volume e destino com baseline do usuário/função
priorizar dado sensível, destino pessoal/raro e fora de horário
expandir outros arquivos, destinos e contas do mesmo usuário/host
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Acesso e coleta

Identifique origem dos arquivos, volume lido, compartilhamentos e se o usuário tinha necessidade de negócio.

### 2. Staging

Procure cópia para pasta temporária, compactação, senha, renomeação e exclusão posterior.

### 3. Saída

Ligue arquivo/processo ao destino, conta, tenant, bytes e horário. Separe sincronização automática de upload manual.

### 4. Impacto

Classifique dados, dono, período e outros envios. Envolva privacidade/jurídico quando houver dado pessoal ou regulado.

## Sinais que aumentam a suspeita

- Leitura em massa de compartilhamento sensível
- Compactação com senha seguida de upload externo
- Destino pessoal, tenant desconhecido ou serviço de transferência raro
- Fora de horário e fora da função do usuário
- Exclusão de staging após envio

## Explicações benignas e como validar

- Backup aprovado
- Entrega legítima a cliente
- Migração planejada
- Backup/migração aprovados
- Entrega ao cliente por canal oficial
- Sincronização corporativa com tenant conhecido
- Publicação de artefato por pipeline autorizado

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Usuário
- Arquivo
- Destino
- Volume
- Aplicação

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Interrompa upload/bloqueie destino quando necessário, preserve metadados e cópia conforme política, revogue sessão e envolva dono do dado. Não abra arquivo sensível sem necessidade e autorização.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Correlação de sequência em janela definida: coleta incomum + compactação + egresso raro. Volume isolado deve gerar prioridade menor.

**Tuning:** Baseline por função, destino e tenant. Allowlist de backup/migração com dono, janela e expiração.

**Teste em lab:** Use arquivos sintéticos classificados como teste, compacte e envie para destino interno controlado. Valide sequência, volume e classificação.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- DLP pode não enxergar conteúdo criptografado
- SaaS legítimo também serve para exfiltrar
- Baseline de volume muda em projeto/migração
- Investigação de insider exige cuidado legal e de privacidade

## Referências

- MITRE ATT&CK Enterprise: T1005 Data from Local System, T1039 Data from Network Shared Drive, T1560.001 Archive via Utility, T1048 Exfiltration Over Alternative Protocol, T1567.002 Exfiltration to Cloud Storage.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
