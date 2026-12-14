# Plano — Manual de Hunting para SOC no GitHub

**Data:** 13/12/2026  
**Status:** planejamento. Nenhum repositório foi criado ou publicado.

## 1. Conceito

Criar um **manual de campo em português, independente de fornecedor**, para profissionais de SOC realizarem hunting no dia a dia em ambientes que normalmente combinam SIEM, XDR, EDR, EPP/ePO, antispam, WAF, firewall, proxy/DNS, VPN, Active Directory/identidade, cloud e SaaS.

Não será:

- um curso teórico;
- uma lista solta de queries;
- uma coleção de IOCs que envelhece em dias;
- um manual preso a um único fornecedor;
- um repositório com dados, nomes ou exemplos de clientes reais.

Será um sistema reutilizável de trabalho:

> **hipótese → telemetria confiável → investigação → pivôs → decisão → detecção ou correção de gap**

## 2. Nome recomendado

**Repositório:** `soc-hunting-field-guide`  
**Título:** **Manual de Hunting para SOC**  
**Subtítulo:** Guia prático e independente de fornecedor para investigar ameaças com SIEM, XDR/EDR, identidade, e-mail, rede, WAF e cloud.

O nome do repositório em inglês ajuda descoberta e carreira. O conteúdo principal fica em PT-BR, que é o diferencial. O README pode ter um resumo curto em inglês.

Alternativas:

- `manual-de-hunting-soc`
- `soc-hunt-playbooks-ptbr`
- `hunting-no-soc`

## 3. Público

- Analista SOC N1 que precisa saber o próximo passo depois do alerta.
- Analista N2/N3 e threat hunter.
- Detection engineer que transforma hunt em regra.
- Profissional de MSSP/MDR que atende ambientes diferentes.
- Líder técnico que precisa padronizar hunting, mentoria e qualidade.

## 4. Princípios para ser perene

1. **Comportamento antes do produto.** O núcleo descreve o comportamento do atacante e a evidência esperada. Queries de fornecedor são adaptadores.
2. **Telemetria antes da conclusão.** Nenhum hunt termina em “não encontrei” sem verificar cobertura, frescor, parse, retenção e fontes silenciosas.
3. **MITRE ATT&CK como mapa, não como enfeite.** Cada hunt mapeia tática/técnica e fontes de dados.
4. **PEAK + ABLE como método.** Preparar, executar e agir com conhecimento; hipótese com ator, comportamento, localização e evidência.
5. **Todo hunt gera um ativo.** Regra de detecção, tuning, correção de telemetria, baseline, playbook ou decisão documentada.
6. **Exemplos sintéticos.** Hosts, usuários, domínios e IPs fictícios. Nada de cliente, empregador ou ambiente real.
7. **Qualidade visível.** Cada página informa status de teste, última revisão, pré-requisitos e limitações.
8. **Pouco e bem feito.** Melhor 12 hunts excelentes e reutilizáveis do que 100 queries sem contexto.

## 5. Arquitetura do repositório

```text
soc-hunting-field-guide/
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── LICENSE-DOCS.md
├── LICENSE-CODE.md
├── docs/
│   ├── 00-comece-aqui/
│   │   ├── o-que-e-hunting.md
│   │   ├── rotina-do-hunter.md
│   │   ├── como-escolher-um-hunt.md
│   │   └── quando-escalar.md
│   ├── 01-metodologia/
│   │   ├── peak-e-able.md
│   │   ├── hipoteses.md
│   │   ├── stacking-e-baseline.md
│   │   ├── pivos-e-linha-do-tempo.md
│   │   └── qualidade-de-telemetria.md
│   ├── 02-telemetria/
│   │   ├── endpoint-xdr-edr-epp-epo.md
│   │   ├── identidade-ad-entra-id.md
│   │   ├── email-antispam.md
│   │   ├── rede-firewall-proxy-dns-vpn.md
│   │   ├── waf-e-aplicacoes-web.md
│   │   ├── cloud-e-saas.md
│   │   └── ativos-vulnerabilidades-e-ti.md
│   ├── 03-playbooks/
│   │   ├── phishing-ate-o-endpoint.md
│   │   ├── roubo-de-credenciais.md
│   │   ├── precursor-de-ransomware.md
│   │   ├── movimento-lateral.md
│   │   ├── c2-e-exfiltracao.md
│   │   ├── comprometimento-web.md
│   │   └── abuso-de-identidade-cloud.md
│   ├── 04-hunts/
│   │   ├── HUNT-000-fonte-silenciosa.md
│   │   ├── HUNT-001-office-gera-shell.md
│   │   └── ...
│   ├── 05-deteccao/
│   │   ├── do-hunt-para-a-regra.md
│   │   ├── tuning-e-allowlist.md
│   │   ├── testes-e-validacao.md
│   │   └── cobertura-mitre.md
│   ├── 06-operacao-soc/
│   │   ├── cadencia-e-backlog.md
│   │   ├── metricas.md
│   │   ├── relatorio-de-hunt.md
│   │   └── mssp-multiambiente.md
│   └── 07-referencias/
│       ├── glossario.md
│       └── fontes.md
├── queries/
│   ├── generico/
│   ├── sigma/
│   ├── kql/
│   ├── spl/
│   └── adaptadores/
│       ├── trellix/
│       ├── microsoft/
│       └── outros/
├── labs/
│   ├── datasets-sinteticos/
│   └── exercicios/
├── templates/
│   ├── hunt.md
│   ├── playbook.md
│   ├── relatorio.md
│   └── fonte-de-telemetria.md
├── catalogo/
│   └── hunts.yaml
└── .github/
    ├── ISSUE_TEMPLATE/
    └── workflows/
```

## 6. O que cada guia de telemetria deve responder

Para XDR/EDR/EPP/ePO, AD/Entra ID, antispam, firewall, proxy/DNS, VPN, WAF, cloud e SaaS:

- Que perguntas esta fonte responde?
- Quais campos são mínimos para hunting?
- Como saber se a fonte está saudável, completa e atualizada?
- Qual retenção mínima faz sentido para investigar?
- Quais são os pontos cegos mais comuns?
- Quais entidades permitem pivô: usuário, host, IP, domínio, hash, processo, sessão, caixa postal, recurso cloud?
- Que outras fontes confirmam ou refutam a hipótese?
- Exemplos sintéticos de evento bom, evento pobre e evento ausente.

## 7. Template padrão de hunt

Cada hunt terá metadados estruturados e o mesmo roteiro:

```yaml
id: HUNT-001
title: Documento do Office gerando shell ou LOLBin
status: rascunho # rascunho | lab | validado-em-campo
difficulty: intermediario
mitre_tactics: [Execution]
mitre_techniques: [T1204.002, T1059]
data_sources: [endpoint-process, email, network]
last_reviewed: 2026-12-13
```

Seções obrigatórias:

1. **Pergunta do hunt** em uma frase.
2. **Hipótese ABLE**: ator, comportamento, localização e evidência.
3. **Por que importa**: impacto e cenário realista.
4. **Pré-requisitos de telemetria** e teste rápido de saúde da fonte.
5. **Escopo e janela**: ativos, usuários, período e exclusões.
6. **Passo a passo** do mais amplo ao mais específico.
7. **Campos para olhar** e como interpretar.
8. **Pivôs**: usuário, host, processo pai/filho, arquivo, domínio, IP, e-mail, sessão e identidade.
9. **Explicações benignas** prováveis.
10. **Critérios de decisão**: benigno, suspeito, incidente, inconclusivo por gap.
11. **Evidências para preservar** e quando escalar para resposta a incidentes.
12. **Contenção sugerida**, sem automatizar ação destrutiva.
13. **Como virar detecção**: lógica, severidade, tuning e allowlist com prazo de expiração.
14. **Métricas**: volume, precisão esperada, hosts/usuários afetados e gaps encontrados.
15. **Referências** e histórico de revisão.

## 8. MVP v0.1 — escopo fechado

### Base

- README com proposta, público, como usar em 10 minutos e aviso de uso autorizado.
- Metodologia PEAK/ABLE em linguagem prática.
- Guia de qualidade de telemetria e fontes silenciosas.
- Templates de hunt, playbook e relatório.
- Catálogo inicial em YAML.
- Licenças, contribuição e regras de privacidade.

### Guias de telemetria iniciais

1. Endpoint: XDR, EDR, EPP e ePO.
2. Identidade: AD, Entra ID, MFA e VPN.
3. E-mail e antispam.
4. Rede: firewall, proxy, DNS e fluxo.
5. WAF e aplicação web.
6. Cloud e SaaS.

### Primeiros 13 hunts

- **HUNT-000:** Fonte silenciosa ou telemetria degradada.
- **HUNT-001:** Office ou navegador gerando shell/LOLBin.
- **HUNT-002:** PowerShell ou script com download, codificação ou execução incomum.
- **HUNT-003:** Acesso suspeito à memória do LSASS e roubo de credenciais.
- **HUNT-004:** Password spray, força bruta e sucesso após falhas.
- **HUNT-005:** Novo administrador local/domínio ou mudança em grupo privilegiado.
- **HUNT-006:** Persistência por tarefa agendada, serviço ou WMI.
- **HUNT-007:** Movimento lateral por SMB, RDP, WinRM ou serviço remoto.
- **HUNT-008:** Phishing entregue → clique/anexo → processo ou conexão no endpoint.
- **HUNT-009:** Destino externo raro, beaconing, DNS incomum ou possível túnel DNS.
- **HUNT-010:** Coleta/compactação de dados seguida de upload ou exfiltração.
- **HUNT-011:** Exploração no WAF/web seguida de processo, arquivo ou conexão anômala no servidor.
- **HUNT-012:** Cloud: nova chave, novo papel privilegiado, log desativado ou armazenamento público.

Isso já cobre endpoint, identidade, e-mail, rede, web e cloud sem tentar abraçar tudo.

## 9. Adaptadores de query

Ordem recomendada:

1. **Lógica genérica** em pseudocódigo e tabela de campos.
2. **Sigma**, quando a lógica couber, como formato portável.
3. **KQL** para Microsoft Sentinel/Defender, útil também para portfólio Microsoft.
4. **SPL** para Splunk.
5. **Trellix** como adaptador de prova prática: ePO, ENS/EPP, HX/EDR e XDR/SIEM, sem transformar o manual em material de fornecedor.
6. Outros adaptadores só quando houver teste ou contribuição qualificada.

Regra: nenhuma query entra sem explicar campos, janela, agrupamento, falsos positivos e como adaptar ao ambiente.

## 10. Roadmap

### v0.1 — Manual utilizável

- Estrutura, README, metodologia, telemetria, templates e 13 hunts.
- Catálogo navegável por fonte, técnica MITRE, dificuldade e cenário.
- Revisão de privacidade e exemplos sintéticos.

### v0.2 — Adaptadores e detecção

- Sigma, KQL e SPL para os hunts do MVP.
- Adaptador Trellix inicial.
- Guia “do hunt para a regra” com tuning e testes.
- Camada do MITRE ATT&CK Navigator gerada a partir do catálogo.

### v0.3 — Laboratório e mentoria

- Datasets sintéticos pequenos.
- Exercícios para N1/N2 com gabarito comentado.
- Playbooks completos de phishing, ransomware precursor, movimento lateral e cloud.
- Relatórios de exemplo.

### v1.0 — Referência pública

- Site com GitHub Pages/MkDocs e busca.
- CI para links, Markdown e validação do catálogo/Sigma.
- Processo de revisão trimestral.
- Versões e changelog estáveis.
- Contribuições externas com revisão editorial.

## 11. Governança e manutenção

- Revisão trimestral de links, técnicas MITRE e adaptadores.
- Campo `last_reviewed` em todo hunt.
- Status honesto: `rascunho`, `lab` ou `validado-em-campo`.
- Issue templates: novo hunt, correção, novo adaptador e gap de telemetria.
- PR checklist: sem dado real, hipótese testável, explicações benignas, pivôs, decisão e detecção.
- Queries antigas são marcadas como depreciadas, não apagadas sem registro.
- Licença sugerida: **CC BY 4.0** para documentação e **MIT** para scripts/código.

## 12. Métricas de sucesso

Não medir só estrelas. Medir uso real:

- hunts executados e reutilizados;
- detecções criadas a partir de hunts;
- gaps de telemetria encontrados e corrigidos;
- tempo para um N1 chegar a uma decisão fundamentada;
- contribuições e correções da comunidade;
- citações em treinamentos, portfólio e mentoria;
- cobertura MITRE com evidência, não apenas regra existente.

## 13. Relação com os projetos atuais

- Conecta com o preprint **IQT-SOC**: qualidade de telemetria vira a fundação do manual.
- Reforça o posicionamento de engenheiro/especialista de segurança sem prender a identidade a um fornecedor.
- Trellix entra como prova prática em adaptador, não como marca do projeto.
- Adaptadores Microsoft podem apoiar uma eventual rota de portfólio/MVP, sem mudar o núcleo vendor-neutral.
- Serve como material de mentoria N1 e prova pública de liderança técnica.

## 14. Decisões antes de criar

1. Nome final do repositório.
2. Público desde o início ou privado até a v0.1 ficar pronta.
3. PT-BR com resumo em inglês, como recomendado, ou bilíngue completo depois.
4. Licenças CC BY 4.0 + MIT.
5. Confirmar o MVP de 13 hunts.
6. Primeiro adaptador depois do núcleo genérico: Sigma/KQL ou Trellix.

## 15. Próximo passo recomendado

Criar primeiro o **esqueleto local** do repositório com README, estrutura, templates, catálogo e os três primeiros documentos. Revisar com calma e só depois publicar no GitHub. A conta do GitHub não deve ser presumida conectada sem nova verificação.

---

## 16. Revisão de cobertura — “cobre tudo?”

**Resposta curta:** o MVP cobre o núcleo mais comum de um SOC corporativo, mas **não cobre tudo**. Para o manual ser realmente abrangente e perene, a arquitetura precisa nascer com uma taxonomia completa de camadas, mesmo que o conteúdo seja publicado em fases.

A promessa pública correta não deve ser “cobre todas as soluções do mercado”, porque categorias surgem, se fundem e mudam de nome. A promessa forte e defensável é:

> **Cobrir todas as camadas relevantes de proteção e telemetria que podem gerar evidência para hunting, de forma independente de fornecedor, com expansão contínua por adaptadores.**

### 16.1 Camadas e categorias a mapear

| Camada | Categorias/soluções que podem alimentar hunting | Evidência típica |
|---|---|---|
| Ativos e contexto | CMDB, inventário, CAASM, EASM/ASM, gestão de vulnerabilidades, CTEM, patch, BAS | dono, criticidade, exposição, CVE, ativo desconhecido, controle testado |
| Endpoint e servidor | EPP/NGAV, EDR, XDR, ePO/gestão de endpoint, HIPS, FIM, device control, criptografia, UEM/MDM/MTD | processo, arquivo, registro, memória, rede do host, isolamento, postura |
| Identidade | AD, Entra ID/IdP, SSO, MFA, IAM, IGA, PAM/PIM, ITDR, UEBA, PKI/certificados | logon, token, grupo, papel, sessão privilegiada, risco, mudança de credencial |
| E-mail e colaboração | antispam/SEG, anti-phishing, sandbox, CDR, DMARC/DKIM/SPF, DLP, auditoria M365/Google | remetente, URL, anexo, entrega, clique, regra de caixa, compartilhamento |
| Navegador e web | SWG/proxy, CASB, SSE/SASE, DNS security, RBI, extensão de navegador | domínio, URL, categoria, upload/download, SaaS descoberto, sessão web |
| Rede | NGFW/firewall, IPS/IDS, NDR/NTA, NetFlow, DNS, DHCP, NAC, microsegmentação, DDoS, balanceador | fluxo, sessão, SNI, assinatura, varredura, beaconing, leste-oeste |
| Acesso remoto | VPN, ZTNA/SDP, bastion/jump host, RDP gateway | usuário, dispositivo, IP, postura, recurso acessado, sessão |
| Aplicação e API | WAF/WAAP, API security, RASP, logs de aplicação, CDN, bot management | requisição, payload, autenticação, erro, abuso de API, webshell |
| Cloud e SaaS | CSPM, CWPP, CNAPP, CDR, CIEM, CASB, logs AWS/Azure/GCP, SaaS audit | API, IAM, recurso criado, chave, storage, rede, workload |
| Containers e plataforma | Kubernetes audit, runtime security, registry, admission control, service mesh | pod, imagem, exec, segredo, RBAC, rede entre serviços |
| Dados | DLP, DSPM, classificação, DAM/database activity, backup, snapshot, e-discovery | acesso, exportação, compartilhamento, deleção, restauração, ransomware |
| Desenvolvimento e supply chain | SCM/Git audit, CI/CD, SAST/DAST/SCA, secrets scanning, SBOM, assinatura de artefato | commit, pipeline, segredo, dependência, build, deploy |
| OT/IoT e físico | OT monitoring, ICS, IoT security, câmeras, controle de acesso físico | ativo industrial, protocolo, comando, presença, acesso a área |
| Inteligência e engano | TIP/threat intel, dark web monitoring, deception/honeypot, canary token | IOC, TTP, credencial vazada, interação com isca |
| Operação e resposta | SIEM, data lake, pipeline de logs, SOAR, ticketing/case, DFIR, MDR/MSSP | correlação, retenção, enriquecimento, ação, evidência, SLA |
| IA e agentes | logs de LLM/copiloto, gateway de IA, MCP/tools, DLP para IA, identidade de agente | prompt, ferramenta chamada, dado acessado, aprovação, ação executada |

### 16.2 O que “cobrir uma camada” significa

Não basta citar a sigla. Cada categoria precisa de uma ficha com:

1. o que a solução enxerga e o que ela **não** enxerga;
2. eventos e campos mínimos para hunting;
3. perguntas que ela ajuda a responder;
4. pivôs para outras camadas;
5. sinais de fonte silenciosa ou telemetria degradada;
6. retenção, atraso, amostragem e limites de API;
7. falsos positivos e explicações benignas;
8. hunts relacionados;
9. adaptadores por fornecedor, quando houver teste;
10. status de cobertura: `mapeado`, `guia-pronto`, `hunts-prontos`, `adaptador-testado`.

### 16.3 Cobertura de hunting, não só de ferramentas

O manual também precisa cobrir os modos de trabalho:

- hunting orientado por hipótese;
- baseline e análise exploratória;
- hunting assistido por modelo/IA;
- hunting orientado por inteligência e TTP;
- hunting pós-incidente e busca de escopo;
- hunting de gap de telemetria e cobertura MITRE;
- validação com emulação/purple team/BAS;
- conversão para detecção, tuning e automação;
- comunicação, relatório e handoff para IR;
- operação em SOC interno, MSSP/MDR e multiambiente;
- privacidade, LGPD, autorização e minimização de dados.

### 16.4 Fases de cobertura

- **Fase 1 — núcleo SOC:** endpoint, identidade, e-mail, rede, WAF, cloud/SaaS, SIEM/XDR e ativos.
- **Fase 2 — expansão corporativa:** PAM/ITDR, CASB/SSE, DLP, NDR, NAC/ZTNA, vulnerabilidades/EASM, backup e deception.
- **Fase 3 — plataforma e produto:** containers/Kubernetes, API, banco de dados, CI/CD, supply chain e IA/agentes.
- **Fase 4 — ambientes especializados:** mobile, OT/ICS, IoT, físico e setores regulados.

Assim, o mapa nasce completo, mas a publicação continua viável. A página inicial do site pode mostrar uma **matriz de cobertura** com o status real de cada camada, sem fingir que tudo já está pronto.

## 17. Site no GitHub Pages

Sim. A melhor arquitetura é **um único repositório** servindo duas experiências:

- no GitHub: código, Markdown, templates, catálogo, queries, labs e contribuições;
- no GitHub Pages: site navegável, com busca, filtros e leitura confortável no celular e no desktop.

### 17.1 Tecnologia recomendada

**Astro Starlight** como primeira opção:

- conteúdo em Markdown/MDX, fácil de manter e revisar por PR;
- busca estática integrada;
- bom suporte a português e futura versão em inglês;
- páginas rápidas e leves;
- componentes interativos para catálogo, filtros e matriz de cobertura;
- publicação no GitHub Pages via GitHub Actions.

**Docusaurus** como alternativa se a prioridade for ecossistema React, versionamento formal da documentação e componentes mais complexos.

Evitar começar com HTML manual: fica bonito no início, mas vira custo de manutenção quando o manual crescer. Também não recomendo apostar o projeto de longo prazo em tema cuja manutenção futura esteja incerta sem avaliar o sucessor.

### 17.2 Experiência do site

Página inicial orientada à tarefa, não uma landing page vazia:

- busca global;
- “Tenho um alerta, por onde começo?”;
- “Quero fazer um hunt hoje”;
- “Quero verificar se enxergo o ambiente”;
- catálogo filtrável por camada, fonte, técnica MITRE, dificuldade, cenário e status;
- matriz de cobertura das camadas;
- mapa MITRE com hunts relacionados;
- guias por solução/categoria;
- playbooks por cenário;
- checklists imprimíveis;
- glossário;
- changelog e últimas revisões.

### 17.3 Estrutura técnica

```text
repo/
├── src/content/docs/        # conteúdo do site em Markdown/MDX
├── src/components/          # catálogo, filtros, matriz, checklists
├── data/
│   ├── hunts.yaml           # catálogo estruturado
│   ├── camadas.yaml         # taxonomia e status de cobertura
│   └── fontes.yaml          # categorias e telemetria
├── queries/                 # Sigma, KQL, SPL e adaptadores
├── labs/                    # datasets sintéticos e exercícios
├── templates/
├── scripts/                 # validação e geração de índices
└── .github/workflows/
    ├── ci.yml               # links, lint, catálogo, Sigma
    └── deploy-pages.yml     # build e publicação
```

### 17.4 Regras para o site continuar perene

- O Markdown é a fonte da verdade; o site é gerado dele.
- Catálogo e matriz são gerados a partir de YAML validado, não editados à mão em HTML.
- Toda página mostra status, última revisão e fontes relacionadas.
- Busca e filtros funcionam sem backend e sem coletar dados do visitante.
- Nada de analytics invasivo; se houver métrica, que seja mínima e declarada.
- Domínio próprio pode vir depois; começar com `usuario.github.io/soc-hunting-field-guide`.
- O repositório público e o site público precisam da mesma regra: nenhum dado real de cliente ou empregador.

### 17.5 Decisão atualizada

O projeto passa a ser planejado como:

> **Manual + catálogo + site**, com taxonomia completa das camadas desde o desenho, MVP focado no núcleo SOC e expansão pública por fases com matriz de cobertura transparente.
