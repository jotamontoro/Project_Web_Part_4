# Evidências de execução — Parte 4

Relatório consolidado: [PDF](../Relatorio_Evidencias_Parte4.pdf).

- [01.png](01.png) — Ambiente Linux e Docker: Ubuntu 26.04.1 LTS, Docker 29.8.0 e Docker Compose 5.5.1 identificados no terminal WSL.
- [02.png](02.png) — Infraestrutura GlitchTip: PostgreSQL 16 e Redis 7 saudáveis; GlitchTip Web e Worker 6.2.6 em execução. Porta 8000 publicada apenas em localhost.
- [03.png](03.png) — Projeto de monitoramento: Organização CredFacil e projeto credfacil-frontend, plataforma Next.js. DSN local gerada; chave pública ocultada nesta cópia.
- [04.png](04.png) — Inicialização do Next.js: Next.js 16.4.6 iniciado em desenvolvimento, com .env.local e SDK Sentry. Avisos não impediram a execução.
- [04a.png](04a.png) — Laboratório de resiliência: Painel com três cenários intencionais de falha, sem alteração do banco real.
- [05.png](05.png) — Falha de renderização no cliente: Interface temática do error.tsx exibida após a exceção de processamento do formulário.
- [06.png](06.png) — Recuperação do segmento: Após acionar Tentar novamente, o laboratório voltou a ser exibido. O indicador de desenvolvimento preserva o erro anterior.
- [07.png](07.png) — Falha assíncrona no servidor: Simulação de indisponibilidade do banco de dados durante consulta de crédito; interface de recuperação exibida.
- [07a.png](07a.png) — Telemetria do servidor: Evento CREDFACIL-FRONTEND-3, runtime server, ambiente development. Stack trace identifica app/testes/servidor/page.tsx, linha 8.
- [08.png](08.png) — Tratamento global em desenvolvimento: Interface global de indisponibilidade exibida após falha no layout raiz; indicador de desenvolvimento ainda visível.
- [08a.png](08a.png) — Captura automática da falha global: Evento CREDFACIL-FRONTEND-4, ambiente development, capturado pelo mecanismo automático do navegador. Não comprova sozinho a captura explícita.
- [09.png](09.png) — Telemetria do cliente: Evento CREDFACIL-FRONTEND-1, runtime browser, ambiente development, camada segmento, handled: yes e stack trace presente.
- [10.png](10.png) — Compilação de produção: npm run build concluído com sucesso: compilação, TypeScript, geração de páginas e otimização.
- [10a.png](10a.png) — Inicialização em produção: Comando npm run start / next start executado na porta 3000. Servidor pronto em 167 ms.
- [11.png](11.png) — Interface global em produção: Fallback global personalizado exibido sem o indicador de desenvolvimento, após inicialização com next start.
- [12.png](12.png) — Telemetria global em produção: Evento CREDFACIL-FRONTEND-6: environment production, camada global, runtime browser e handled: yes. Stack trace presente, com arquivos minificados.

Os testes foram executados em 27/11/2026 (horário local). As operações reais do backend não foram revalidadas.
