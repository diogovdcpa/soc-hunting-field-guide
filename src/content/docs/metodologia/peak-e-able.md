---
title: PEAK e ABLE
description: Preparar, executar e agir com conhecimento, com hipóteses testáveis.
---

## PEAK

1. **Prepare:** escolha o tema, pesquise o comportamento, defina hipótese, fontes, escopo e janela.
2. **Execute:** colete, consulte, faça stacking/baseline, refine a hipótese e investigue outliers.
3. **Act with Knowledge:** documente, escale se necessário, crie ou ajuste detecção e corrija gaps.

## ABLE

Uma hipótese forte nomeia:

- **Actor:** quem ou que tipo de ator;
- **Behavior:** comportamento esperado;
- **Location:** onde ele apareceria;
- **Evidence:** evidência que confirmaria ou refutaria.

Exemplo: “Se um operador de ransomware já tiver acesso administrativo, veremos processo incomum acessando o LSASS em estações e servidores, evidenciado por telemetria de endpoint e logons seguintes.”

## Tipos de hunt

- **Por hipótese:** comportamento específico.
- **Baseline/exploratório:** aprender o normal e investigar desvios.
- **Assistido por modelo:** estatística ou IA sugere candidatos; humano decide.
- **Por gap:** provar se o SOC enxerga e detecta uma técnica relevante.
