# Manual de Hunting para SOC

Guia prático em português, independente de fornecedor, para profissionais de SOC realizarem threat hunting em ambientes com SIEM, XDR, EDR, EPP/ePO, antispam, WAF, firewall, AD/identidade, cloud e demais camadas de proteção.

> **Estado:** primeira versão pública. Os 13 hunts foram revisados e aprofundados, mas continuam em rascunho até teste em lab/campo. A taxonomia de camadas está mapeada, os guias do núcleo SOC estão em versão inicial e os 13 primeiros hunts foram revisados e aprofundados, mas continuam em rascunho até teste em lab/campo.

**Repositório:** https://github.com/diogovdcpa/soc-hunting-field-guide  
**Site:** https://diogovdcpa.github.io/soc-hunting-field-guide/

## Ideia central

**Hipótese → qualidade da telemetria → investigação → pivôs → decisão → detecção ou correção do gap.**

O núcleo descreve comportamento e evidência. Produtos entram como adaptadores testados, sem prender o manual a um fornecedor.

## O que já existe

- Site Astro Starlight em PT-BR, pronto para GitHub Pages.
- Matriz de cobertura com 14 camadas de proteção/telemetria.
- Guias iniciais de endpoint, identidade, e-mail, rede, aplicação/API e cloud.
- Catálogo filtrável com 13 hunts revisados, hipótese ABLE, pré-requisitos, lógica genérica, decisão, contenção, detecção e teste em lab.
- Metodologia PEAK/ABLE e qualidade de telemetria.
- Templates de hunt, camada, playbook e relatório.
- Estrutura para queries Sigma/KQL/SPL e adaptadores.
- CI de validação/build e workflow de deploy para GitHub Pages.

## Rodar localmente

Requer Node.js 22.12 ou superior. O projeto usa Node 24 no `.nvmrc`.

```bash
npm install
npm run dev
```

Validar e gerar o site:

```bash
npm run validate
npm run check
npm run build
npm run preview
```

## Site e GitHub Pages

1. Crie o repositório `diogovdcpa/soc-hunting-field-guide`.
2. Em **Settings → Pages**, escolha **GitHub Actions** como fonte.
3. Faça push para `main`. O workflow `.github/workflows/deploy.yml` publica o site.
4. Confira CI, deploy e a URL pública antes de anunciar.

Atenção: site do GitHub Pages é público por padrão. Nunca publique dado real de cliente, empregador ou ambiente produtivo.

## Estrutura

```text
src/content/docs/   conteúdo do site em Markdown/MDX
src/components/     matriz de cobertura e catálogo filtrável
src/data/           camadas e hunts estruturados em JSON
queries/            lógica genérica, Sigma, KQL, SPL e adaptadores
labs/               datasets sintéticos e exercícios
templates/          modelos reutilizáveis
scripts/            validação do catálogo
.github/            CI, deploy e templates de issue/PR
PLANO.md            plano completo do projeto
```

## Regras do projeto

- Exemplos sempre sintéticos.
- Uso apenas em ambientes autorizados.
- Status honesto: rascunho, lab ou validado em campo.
- Nenhuma query sem campos, janela, falsos positivos e forma de adaptar.
- Documentação sob CC BY 4.0 e código sob MIT; veja `LICENSE.md`.

## English summary

A Portuguese, vendor-neutral field guide for SOC threat hunting across endpoint, identity, email, network, WAF/API, cloud and other protection layers. The repository generates a searchable GitHub Pages site from Markdown and structured catalog data.
