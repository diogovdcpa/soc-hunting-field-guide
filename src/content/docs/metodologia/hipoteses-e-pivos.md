---
title: Hipóteses e pivôs
description: Como sair de um evento isolado para escopo, cadeia e decisão.
---

## Stacking

Agrupe valores e olhe primeiro os mais raros: par pai-filho, domínio, usuário, destino, comando, URI ou recurso. Raridade não é malícia, mas é um bom lugar para começar.

## Baseline

Compare com o normal da entidade, do grupo semelhante e do ambiente. Um comportamento comum na empresa pode ser anômalo para um servidor; um comportamento raro pode ser rotina de um administrador.

## Pivôs principais

- Usuário → dispositivos, sessões, grupos, e-mails e recursos.
- Host → processos, arquivos, logons, conexões e persistência.
- Arquivo/hash → origem, outros hosts, execução e rede.
- Domínio/IP → hosts, usuários, DNS, proxy, firewall e e-mail.
- Mensagem → destinatários, URL, anexo, clique e endpoint.
- Recurso cloud → ator, política, chave, rede e dados acessados.

## Linha do tempo

Monte eventos com horário normalizado, fonte e confiança. Separe fato observado, inferência e lacuna.
