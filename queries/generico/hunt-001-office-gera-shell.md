# HUNT-001 · Office ou navegador gerando shell/LOLBin — lógica genérica

Status: rascunho revisado em 13/12/2026. Adaptar campos ao SIEM/XDR e testar antes de virar regra.

## Pergunta

Documentos ou navegadores estão gerando shells, scripts ou utilitários incomuns?

## Fontes

- EDR/XDR
- EPP/ePO
- E-mail/antispam
- Proxy/DNS

## Pseudocódigo

```text
pais = Office, navegador, leitor de PDF e compactador
filhos = shell, script host, interpretador, LOLBin e instalador incomum
agrupar por pai, filho, caminho, assinatura, usuário e host; ordenar por raridade
enriquecer com origem do arquivo, rede, persistência e outros destinatários
```

## Saída mínima

Entidade principal, horário, fonte, sinais de risco, explicação benigna testada, decisão e pivôs.

## Tuning

Allowlist por assinatura, caminho, hash de macro corporativa e grupo de usuários, com expiração. Evite liberar apenas pelo nome do processo filho.

## Teste

Em lab isolado, use documento de teste controlado que abra um processo inofensivo e confirme árvore, origem e alerta. Teste também macro legítima para medir falso positivo.
