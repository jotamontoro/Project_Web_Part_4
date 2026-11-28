# Evidências de execução — Parte 4

[Relatório consolidado em PDF](../Relatorio_Evidencias_Parte4.pdf)

## Revalidação no Chromium com build de produção

- [04a.png](04a.png) — Laboratório revisado com formulário e valor fictício.
- [05.png](05.png) — Fallback do segmento depois do envio do formulário simulado.
- [06.png](06.png) — Volta ao laboratório depois de acionar **Tentar novamente**.
- [13.png](13.png) — Fallback global após a exceção no próprio `RootLayout` no servidor.
- [14.png](14.png) — Recuperação global com retorno ao laboratório.

A revisão também reproduziu o fallback e a recuperação do cenário de banco indisponível. Um receptor HTTP local recebeu os eventos do SDK em produção. O navegador emitiu o erro do formulário com `camada=segmento` e a captura do fallback raiz com `camada=global`. O servidor emitiu os erros originais de indisponibilidade simulada e de inicialização do layout. A cópia do erro raiz no navegador chegou com a mensagem sanitizada pelo Next.js e sem frames. O evento do servidor preservou a mensagem original e o frame da aplicação. As capturas do painel GlitchTip abaixo são da execução original.

## Execução original no GlitchTip (27/11/2026)

- [01.png](01.png) — Ambiente WSL, Ubuntu, Docker e Docker Compose.
- [02.png](02.png) — PostgreSQL e Redis saudáveis. GlitchTip Web e Worker 6.2.6 em execução, com a porta web restrita ao localhost.
- [03.png](03.png) — Organização CredFacil e projeto credfacil-frontend. As áreas contendo a DSN e o endpoint de segurança foram cobertas.
- [04.png](04.png) — Inicialização do Next.js 16.4.6 em desenvolvimento.
- [07.png](07.png) — Fallback do cenário assíncrono de indisponibilidade simulada no servidor.
- [07a.png](07a.png) — Evento CREDFACIL-FRONTEND-3 com `runtime=server`, ambiente `development` e stack trace em `app/testes/servidor/page.tsx`, linha 8.
- [08.png](08.png) — Fallback global em desenvolvimento, acionado pelo componente client que integrava o layout na versão original.
- [08a.png](08a.png) — Evento CREDFACIL-FRONTEND-4, capturado automaticamente pelo navegador em desenvolvimento.
- [09.png](09.png) — Evento CREDFACIL-FRONTEND-1 com `runtime=browser`, `camada=segmento`, `handled=yes` e stack trace em desenvolvimento.
- [10.png](10.png) — Build de produção concluído.
- [10a.png](10a.png) — Inicialização em produção na porta 3000.
- [11.png](11.png) — Fallback global em produção com o disparador original.
- [12.png](12.png) — Evento CREDFACIL-FRONTEND-6 com `environment=production`, `camada=global`, `runtime=browser`, `handled=yes` e stack trace minificado.
