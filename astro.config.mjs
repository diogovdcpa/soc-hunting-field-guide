// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// URL pública preparada para a conta diogovdcpa. ASTRO_SITE/ASTRO_BASE permitem domínio próprio no futuro.
const site = process.env.ASTRO_SITE || 'https://diogovdcpa.github.io';
const base = process.env.ASTRO_BASE || '/soc-hunting-field-guide';

export default defineConfig({
	site,
	base,
	integrations: [
		starlight({
			title: 'Manual de Hunting para SOC',
			description: 'Guia prático e independente de fornecedor para threat hunting em SOC.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Português (Brasil)', lang: 'pt-BR' },
			},
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/diogovdcpa/soc-hunting-field-guide' }],
			editLink: { baseUrl: 'https://github.com/diogovdcpa/soc-hunting-field-guide/edit/main/' },
			lastUpdated: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			sidebar: [
				{
					label: 'Comece aqui',
					items: [
						{ label: 'Visão geral', slug: 'comece-aqui' },
						{ label: 'Como usar no turno', slug: 'comece-aqui/como-usar' },
						{ label: 'Rotina do hunter', slug: 'comece-aqui/rotina' },
						{ label: 'Quando escalar', slug: 'comece-aqui/quando-escalar' },
					],
				},
				{
					label: 'Metodologia',
					items: [
						{ label: 'Visão geral', slug: 'metodologia' },
						{ label: 'PEAK e ABLE', slug: 'metodologia/peak-e-able' },
						{ label: 'Qualidade de telemetria', slug: 'metodologia/qualidade-de-telemetria' },
						{ label: 'Hipóteses e pivôs', slug: 'metodologia/hipoteses-e-pivos' },
					],
				},
				{
					label: 'Camadas e telemetria',
					items: [
						{ label: 'Matriz de cobertura', slug: 'camadas' },
						{ label: 'Endpoint e servidor', slug: 'camadas/endpoint-e-servidor' },
						{ label: 'Identidade', slug: 'camadas/identidade' },
						{ label: 'E-mail e colaboração', slug: 'camadas/email-e-colaboracao' },
						{ label: 'Rede e acesso remoto', slug: 'camadas/rede-e-acesso' },
						{ label: 'Aplicação e API', slug: 'camadas/aplicacao-e-api' },
						{ label: 'Cloud e plataforma', slug: 'camadas/cloud-e-plataforma' },
					],
				},
				{
					label: 'Hunts',
					items: [
						{ label: 'Catálogo filtrável', slug: 'hunts' },
						{ label: 'HUNT-000 · Fonte silenciosa ou telemetria degradada', slug: 'hunts/hunt-000-fonte-silenciosa' },
						{ label: 'HUNT-001 · Office ou navegador gerando shell/LOLBin', slug: 'hunts/hunt-001-office-gera-shell' },
						{ label: 'HUNT-002 · Script com download, codificação ou execução incomum', slug: 'hunts/hunt-002-script-incomum' },
						{ label: 'HUNT-003 · Acesso suspeito ao LSASS', slug: 'hunts/hunt-003-lsass' },
						{ label: 'HUNT-004 · Password spray, força bruta e sucesso após falhas', slug: 'hunts/hunt-004-password-spray' },
						{ label: 'HUNT-005 · Novo administrador ou grupo privilegiado alterado', slug: 'hunts/hunt-005-novo-administrador' },
						{ label: 'HUNT-006 · Persistência por tarefa, serviço ou WMI', slug: 'hunts/hunt-006-persistencia' },
						{ label: 'HUNT-007 · Movimento lateral por SMB, RDP, WinRM ou serviço remoto', slug: 'hunts/hunt-007-movimento-lateral' },
						{ label: 'HUNT-008 · Phishing entregue até o endpoint', slug: 'hunts/hunt-008-phishing-endpoint' },
						{ label: 'HUNT-009 · Destino raro, beaconing ou DNS incomum', slug: 'hunts/hunt-009-c2-dns' },
						{ label: 'HUNT-010 · Coleta, compactação e upload', slug: 'hunts/hunt-010-exfiltracao' },
						{ label: 'HUNT-011 · Exploração no WAF seguida de atividade no servidor', slug: 'hunts/hunt-011-waf-servidor' },
						{ label: 'HUNT-012 · Cloud: chave, papel privilegiado, log desativado ou storage público', slug: 'hunts/hunt-012-cloud-iam' },
					],
				},
				{
					label: 'Playbooks e operação',
					items: [
						{ label: 'Playbooks por cenário', slug: 'playbooks' },
						{ label: 'Do hunt para a detecção', slug: 'deteccao' },
						{ label: 'Operação do SOC', slug: 'operacao' },
					],
				},
				{
					label: 'Referências',
					items: [
						{ label: 'Glossário', slug: 'referencias/glossario' },
						{ label: 'Fontes e leituras', slug: 'referencias/fontes' },
						{ label: 'Sobre o projeto', slug: 'sobre' },
					],
				},
			],
		}),
	],
});
