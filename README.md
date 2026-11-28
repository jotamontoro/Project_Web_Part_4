# CredFácil — Parte 4 | Resiliência e monitoramento

Projeto acadêmico de Programação Web 2. Next.js App Router 16, NestJS e Prisma/PostgreSQL. A parte 4 adiciona Error Boundaries e captura de exceções via SDK Sentry para uma instância local do GlitchTip.

## 1. GlitchTip (terminal WSL/Linux)

Na pasta deste projeto:

```bash
cd infra
[ -f .env ] || printf 'GLITCHTIP_SECRET_KEY=%s\n' "$(openssl rand -hex 32)" > .env
docker compose config --quiet
docker compose up -d postgres redis
docker compose run --rm web ./manage.py migrate
docker compose up -d
docker compose ps
```

Em reinicializações, abra o Docker Desktop, entre no WSL com `wsl`, navegue até `infra` e execute apenas `docker compose up -d` e `docker compose ps`. Preserve o `.env` e os volumes existentes.

Acesse http://localhost:8000. Cadastre a primeira conta, crie a organização CredFacil e um projeto JavaScript/Next.js. Copie a DSN do projeto nas configurações. Se a interface solicitar verificação de email, consulte `docker compose logs web worker` (email via console). Não exponha este ambiente de demonstração à internet.

O PostgreSQL e o Redis do GlitchTip não publicam portas no host. O worker usa GlitchTip 6.2.6, versão com suporte a worker separado. Para interromper, use `docker compose down` (sem `-v`, para preservar eventos).

## 2. Frontend (PowerShell ou WSL)

Na raiz do projeto, em outro terminal:

```bash
cd frontend
npm install
```

Use `npm install` na primeira execução, para instalar o SDK e atualizar o lockfile. Crie `.env.local` a partir de `.env.local.example` (PowerShell: `Copy-Item .env.local.example .env.local`; Linux: `cp .env.local.example .env.local`). Preencha ambas as variáveis DSN com a DSN real gerada pelo painel.

```dotenv
NEXT_PUBLIC_SENTRY_DSN=http://CHAVE_PUBLICA@localhost:8000/ID
SENTRY_DSN=http://CHAVE_PUBLICA@localhost:8000/ID
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ENABLE_FAILURE_TESTS=true
```

Requer Node.js 22+ recomendado. Execute `npm run dev` e abra http://localhost:3000/testes. Os testes intencionais independem da API e do banco do CredFácil.

Para validar o tratamento global, use obrigatoriamente a execução de produção (o overlay de desenvolvimento do Next.js pode ocultar a tela):

```bash
npm run build
npm run start
```

Pare o servidor de desenvolvimento antes de iniciar o de produção. Após alterar variáveis NEXT_PUBLIC, refaça o build.

## 3. Backend original (para utilizar as funcionalidades normais)

O banco do CredFácil é distinto do banco do GlitchTip. Preserve o seu arquivo `backend/.env` original, sem publicá-lo, e configure `PORT=3001` para evitar conflito com o GlitchTip. Se necessário, use `.env.example` e preencha a URL institucional; conecte a VPN conforme orientação do professor.

```bash
cd backend
npm ci
npm run prisma:generate
npm run prisma:migrate:deploy
npm run start:dev
```

No PowerShell, se necessário, utilize `$env:PORT="3001"` antes de iniciar a API. No Linux, `PORT=3001 npm run start:dev`. CORS permite o frontend na porta 3000. A API usa os mesmos casos de uso, regras e repositório Prisma da parte 3.

## 4. Testes e evidências

Acesse `/testes` e execute cada disparador separadamente:
- **Client:** o botão altera estado React e a renderização seguinte lança `Error`. A boundary do segmento captura e exibe a mensagem temática. Clique em Tentar novamente para executar `reset()`.
- **Server:** a rota `/testes/servidor` simula uma consulta assíncrona indisponível. `onRequestError` registra a exceção original no servidor (inclusive quando o erro chega sanitizado ao navegador em produção). O botão solicita nova renderização com a simulação de recuperação.
- **Global:** o botão recarrega a página e ativa uma falha única em componente montado diretamente no root layout, fora das boundaries de segmentos. Em produção, verifique a tela de `global-error.tsx` e o evento. A flag é consumida antes de lançar a exceção.

No GlitchTip, abra Issues, selecione o projeto e ambiente (`development` ou `production`), abra o evento e confira stack trace, mensagem, tags `projeto`, `runtime`, `camada` e `feature` (quando aplicáveis). O stack original do servidor pode aparecer em evento distinto do erro sanitizado da boundary. Os mapas de código de produção não são enviados ao GlitchTip automaticamente; para evidência de linhas legíveis, utilize também desenvolvimento ou configure upload de sourcemaps compatível com a instância.

Os screenshots reais estão em `docs/evidencias/` e no [relatório PDF](docs/Relatorio_Evidencias_Parte4.pdf). Para uso normal, desative `NEXT_PUBLIC_ENABLE_FAILURE_TESTS` e reinicie/recompile o frontend.

## 5. Arquivos principais

- `infra/docker-compose.yml`: PostgreSQL, Redis, web, worker.
- `frontend/instrumentation-client.ts`, `instrumentation.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts`: inicialização do SDK e captura server-side.
- `frontend/app/*/error.tsx`: recuperação por segmento, com UI compartilhada em `components/FalhaSegmento.tsx`.
- `frontend/app/global-error.tsx`: fallback crítico com HTML e body próprios.
- `frontend/app/testes/`: painel de três simulações.
- `docs/evidencias/README.md`: checklist de validação.
- `docs/README-parte3.md`: documentação anterior (histórica; as instruções de execução e persistência antigas estão superadas).

O SDK não envia dados pessoais por padrão e remove usuário, request e breadcrumbs antes do envio. Use exclusivamente dados fictícios; revise as mensagens de erro antes de instrumentar operações que contenham dados financeiros reais. O objetivo aqui é captura de exceções, não monitoramento de transações.

Referências: https://glitchtip.com/documentation/install/ e https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

## 6. Resultado da validação local (27/11/2026)

- Ubuntu 26.04.1 LTS / WSL 2; Docker 29.8.0; Compose 5.5.1; GlitchTip 6.2.6.
- Next.js 16.4.6 observado na instalação local, Node.js v24.18.1. Build e inicialização de produção concluídos.
- Falha client-side e recuperação visual, falha assíncrona server-side e fallback global demonstrados.
- Eventos CREDFACIL-FRONTEND-1 (client), -3 (server) e -6 (global em produção) documentados.
- Limitações: stack trace de navegador minificado em produção; avisos de importação depreciada e hook de navegação do SDK; npm reportou 15 vulnerabilidades sem auditoria detalhada. Não houve revalidação do backend institucional.

### Publicação

Preserve o `frontend/package-lock.json` atualizado pelo npm install local; o ZIP de referência contém o lockfile anterior à instalação. Não publique `.env`, `.env.local`, `node_modules` nem `.next`. Confira `git status --short` antes de adicionar os arquivos e faça um único commit.
