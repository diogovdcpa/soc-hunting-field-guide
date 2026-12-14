---
title: Quando escalar
description: Critérios para sair do hunt e entrar em resposta a incidentes sem perder evidência.
---

Escale quando houver evidência razoável de comprometimento, impacto ou expansão, por exemplo:

- execução maliciosa confirmada ou persistência incomum;
- roubo de credencial, novo administrador ou sessão privilegiada indevida;
- movimento lateral, C2, coleta ou exfiltração;
- exploração web com atividade posterior no servidor;
- desativação de logs, backup ou controle de segurança;
- múltiplos usuários/hosts ligados ao mesmo padrão.

## Antes de conter

- Preserve horários, IDs de evento, hashes, contas, hosts e consultas executadas.
- Registre o que é fato, o que é inferência e o que ainda falta confirmar.
- Evite ação destrutiva sem autorização e sem entender dependências.
- Informe escopo conhecido e escopo ainda desconhecido.

Contenção sem escopo pode apagar evidência e deixar o atacante com outro caminho aberto.
