---
title: "HUNT-004 · Password spray, força bruta e sucesso após falhas"
description: "Uma conta ou origem teve muitas falhas seguidas de sucesso ou desafio MFA incomum?"
sidebar:
  label: "HUNT-004 · Password spray, força bruta e sucesso após falhas"
---

:::caution[Status: rascunho revisado]
Conteúdo aprofundado para revisão e teste. Continue tratando como rascunho até executar em lab ou campo, registrar falsos positivos e validar as fontes do seu ambiente.
:::

## Pergunta

Uma conta ou origem teve muitas falhas seguidas de sucesso ou desafio MFA incomum?

## Por que este hunt importa

O padrão importa mais que o total de falhas. Spray distribui poucas senhas por muitas contas; guessing concentra em uma conta; stuffing testa credenciais vazadas; MFA fatigue tenta vencer pelo cansaço.

## Ficha rápida

- **Camadas:** Identidade, Rede e acesso remoto
- **Fontes:** AD, Entra ID/IdP, VPN/ZTNA, MFA, E-mail/SaaS
- **MITRE ATT&CK:** T1110.003 Password Spraying, T1110.001 Password Guessing, T1110.004 Credential Stuffing, T1621 MFA Request Generation, T1078 Valid Accounts
- **Dificuldade:** iniciante
- **Janela sugerida:** 24 horas para operação; 7 a 30 dias para baseline e campanha lenta
- **Tempo estimado:** 45 a 90 min
- **Revisado em:** 13/12/2026

## Hipótese ABLE

| Elemento | Hipótese |
| --- | --- |
| **Actor** | Atacante externo ou com lista de credenciais |
| **Behavior** | Testa senhas ou gera prompts MFA até obter uma sessão válida |
| **Location** | VPN, e-mail, SaaS, IdP e serviços expostos |
| **Evidence** | Muitas contas por origem, sucesso após falhas, MFA repetido e sessão fora do baseline |

## Pré-requisitos de telemetria

Antes de concluir “não encontrei”, confirme cobertura, frescor, parse, retenção e contexto. Se a fonte não enxerga o período, o resultado é **inconclusivo por gap**, não benigno.

| Fonte | Campos mínimos | Sinal de saúde | Ponto cego |
| --- | --- | --- | --- |
| AD/IdP | conta, resultado, motivo, aplicação, IP, dispositivo, risco, política | Falha e sucesso com mesmo identificador de conta | Log atrasado ou sem motivo reduz precisão |
| VPN/ZTNA | usuário, origem, dispositivo/postura, recurso, sessão | Sessão ligada à autenticação | NAT compartilhado mistura usuários |
| MFA | prompt, aprovação/negativa, método, dispositivo, horário | Sequência de prompts por conta | Aprovação pode ser do próprio usuário sem contexto |

## Lógica genérica

```text
agrupar falhas por origem, conta, aplicação e janelas de 10 min, 1 h e 24 h
spray = muitas contas distintas com poucas falhas por conta
guessing/stuffing = muitas falhas ou origens contra contas específicas
priorizar sucesso após falhas, MFA repetido e sessão fora do baseline
```

Adapte nomes de campos ao SIEM/XDR. A lógica é propositalmente independente de fornecedor; Sigma, KQL, SPL e adaptadores entram depois de teste.

## Investigação

### 1. Classificar o padrão

Meça contas distintas, falhas por conta, origens, aplicações e ritmo. Não use um limiar único para todos os ambientes.

### 2. Sucesso e MFA

Encontre sucesso após sequência, aprovação MFA incomum, novo dispositivo e autenticação legada.

### 3. Sessão posterior

Revise regras de e-mail, consentimento OAuth, download, mudança de MFA, acesso a recurso e persistência.

### 4. Escopo da campanha

Expanda por ASN, user-agent, aplicação e padrão temporal. Ataque distribuído pode não repetir IP.

## Sinais que aumentam a suspeita

- Sucesso após muitas falhas ou prompts MFA
- Muitas contas testadas pela mesma origem/ASN
- Novo país/dispositivo/ASN para a conta
- MFA aprovado após negativas repetidas
- Mudança de regra de e-mail, MFA ou consentimento após logon

## Explicações benignas e como validar

- Senha antiga em dispositivo
- Usuário viajando
- Serviço com credencial desatualizada
- Dispositivo com senha antiga gerando falhas de uma conta
- Usuário viajando e confirmando acesso
- Serviço com credencial desatualizada e origem conhecida
- Teste autorizado com escopo registrado

Valide explicação benigna com evidência independente: assinatura, dono, chamado, janela de mudança, origem, baseline ou confirmação por canal confiável. Nome de processo, IP corporativo ou veredito “limpo” isolados não encerram o hunt.

## Pivôs

- Conta
- IP/ASN
- Dispositivo
- Aplicação
- Sessão

Expanda em duas direções: **para trás**, até a origem/acesso inicial; **para frente**, até persistência, movimento, impacto e outros ativos/contas.

## Critérios de decisão

- **Benigno:** explicação validada, escopo fechado e evidência suficiente.
- **Suspeito:** padrão incomum sem explicação, exigindo expansão, monitoramento ou coleta adicional.
- **Incidente:** evidência razoável de comprometimento, impacto, persistência, exfiltração ou expansão.
- **Inconclusivo:** telemetria ausente, atrasada, sem parse, sem campo crítico ou com retenção insuficiente.

## Contenção e escalonamento

Se houver sucesso suspeito, revogue sessões/tokens, force troca de senha e revisão de MFA, preserve logs e bloqueie origem com cuidado para NAT compartilhado. Expanda para outras contas antes de encerrar.

Registre quem aprovou contenção, horário, entidades afetadas e impacto operacional. Preserve evidência antes de apagar, reiniciar, remover conta ou corrigir configuração, salvo risco imediato maior.

## Evidências mínimas

- Hipótese, escopo, janela e fontes consultadas.
- Saúde da telemetria e período cego, se houver.
- Consultas/lógica executada e principais entidades.
- Linha do tempo com horário e fuso.
- Sinais de suspeita, explicações benignas testadas e decisão.
- Contenção, gaps, detecção proposta e próximos passos.

## Como virar detecção

Correlação multi-janela: spray por contas distintas, guessing por conta, sucesso após falhas e MFA fatigue. Limiar inicial deve ser calibrado por baseline, não copiado como verdade universal.

**Tuning:** Separe VPN, e-mail, SaaS e serviço. Trate NAT, viagem, conta de serviço e senha antiga com contexto e expiração de exceção.

**Teste em lab:** Use dataset sintético ou IdP de lab com falhas controladas. Valide classificação spray/guessing, sucesso posterior e alerta de MFA repetido.

## Métricas do hunt

- Tempo para triagem e para fechar escopo.
- Percentual de candidatos benignos, suspeitos, incidentes e inconclusivos.
- Fontes que faltaram e campos que impediram decisão.
- Detecções criadas/ajustadas e falsos positivos após 7 e 30 dias.
- Cobertura de ativos/contas realmente enxergados na janela.

## Limitações

- IP distribuído e residencial reduz bloqueio simples
- Geolocalização é sinal fraco isolado
- Log de aplicação pode não chegar ao SIEM
- Privacidade exige minimização de dados de autenticação

## Referências

- MITRE ATT&CK Enterprise: T1110.003 Password Spraying, T1110.001 Password Guessing, T1110.004 Credential Stuffing, T1621 MFA Request Generation, T1078 Valid Accounts.
- Metodologia do manual: PEAK, ABLE e qualidade de telemetria.
- Exemplos deste guia são sintéticos. Use somente em ambientes autorizados.
