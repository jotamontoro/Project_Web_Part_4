# Back-end — CredFácil

API desenvolvida com NestJS e TypeScript seguindo arquitetura limpa.

## Camadas

- `src/domain`: entidade `SolicitacaoEmprestimo`, enums, regras de negócio, erros e contrato `SolicitacaoRepository`.
- `src/application/use-cases`: casos de uso independentes do framework (criar, listar, buscar, atualizar, excluir, listar fila e avaliar).
- `src/infra/database`: repositório Prisma que implementa o contrato do domínio.
- `src/infra/http`: controllers NestJS, DTOs, decorator de identificação, guard de papel, filtro de erros e configuração HTTP.

## Executar

```bash
npm ci
npm run prisma:generate
npm run prisma:migrate:deploy
npm run start:dev
```

A API inicia em `http://localhost:3001`. Os registros são persistidos no PostgreSQL configurado em `.env`. Consulte o README da raiz para a configuração e migração do Prisma.

Execute `npm test` para os testes unitários e `npm run test:e2e` para o fluxo HTTP com armazenamento temporário, que dispensa a configuração do PostgreSQL.

## Regras

O solicitante usa o header `x-user-id`. Só pode alterar ou excluir a própria solicitação enquanto estiver pendente. Um solicitante não pode ter mais de uma solicitação pendente. A análise exige `x-role: ANALISTA`; a decisão também recebe `x-user-id` para identificar o analista.

Para configuração do GlitchTip e evidências, consulte o [README da raiz](../README.md).
