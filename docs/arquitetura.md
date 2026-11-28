# Arquitetura e decisões técnicas — CredFácil

## Camadas

- `backend/src/domain`: entidade `SolicitacaoEmprestimo`, enums, erros e contrato `SolicitacaoRepository`.
- `backend/src/application/use-cases`: operações de criação, consulta, edição, exclusão, fila e análise.
- `backend/src/infra/http`: controllers NestJS, DTOs, guard de papéis e tratamento HTTP.
- `backend/src/infra/database`: o módulo de banco injeta `PrismaSolicitacaoRepository`, que implementa `SolicitacaoRepository` com PostgreSQL. Os arquivos do repositório JSON registram a implementação anterior.
- `frontend`: interface Next.js para solicitar, acompanhar e analisar pedidos.

## Máquina de estados atual

```mermaid
stateDiagram-v2
    [*] --> PENDENTE: criar
    PENDENTE --> APROVADA: aprovar (analista)
    PENDENTE --> REPROVADA: reprovar (analista)
    APROVADA --> [*]
    REPROVADA --> [*]
```

Não existem transições de saída de APROVADA/REPROVADA. A entidade rejeita segunda decisão. `editar` e `excluir` são permitidos somente ao proprietário e enquanto PENDENTE. A decisão é exclusiva do papel ANALISTA e o analista não pode avaliar o próprio pedido.

## Regras de negócio implementadas

- Valor solicitado entre R$ 100 e R$ 1.000.000; renda positiva; prazo inteiro entre 1 e 120 meses.
- Valor aprovado positivo e não superior ao solicitado.
- Parcela estimada **sem juros** (`valorAprovado / prazoMeses`) limitada a 30% da renda mensal. É uma **hipótese acadêmica**, não análise financeira real.
- Parecer do analista com no mínimo três caracteres.
- Uma solicitação pendente por solicitante (verificação no caso de uso).
- Registro de auditoria na aprovação/reprovação: identificador, solicitação, estados, autor, justificativa e timestamp.

## Concorrência e auditoria — limitações

`salvarComAuditoria` abre uma transação Prisma, condiciona a atualização ao estado anterior e grava a auditoria após atualizar exatamente uma solicitação. A falha em qualquer etapa reverte a operação. A migration estabelece o vínculo entre a auditoria e a solicitação no PostgreSQL.

A regra de uma pendência por solicitante é verificada no caso de uso, sem índice único parcial. Edição e avaliação também podem concorrer porque a edição usa uma gravação que ocorre depois da consulta de estado. Essas limitações dizem respeito a operações simultâneas nos fluxos legados.

## Autorização — limitação

O guard utiliza o cabeçalho `x-role` e a identificação `x-user-id`. Isso **não é autenticação confiável**: um cliente pode forjar esses valores. Uso acadêmico/demonstrativo, não adequado para produção sem autenticação real e identidade verificada no servidor.

## SOLID (interpretação da estrutura atual)

- **SRP:** domínio contém regras, casos de uso orquestram operações, controllers lidam com HTTP, repositório cuida da persistência.
- **OCP / inversão de dependência:** o módulo de infraestrutura escolhe o adaptador Prisma e os casos de uso dependem do contrato `SolicitacaoRepository`.
- **LSP:** os testes unitários usam o contrato do repositório e a revisão exercita o adaptador Prisma através da API com um PostgreSQL descartável.

## Verificação

O backend inclui 16 testes unitários executáveis com `npm test`. O comando `npm run test:e2e` exercita a API HTTP com o repositório JSON em um diretório temporário. Consulte o índice de evidências para as verificações com PostgreSQL feitas durante a revisão da Parte 4.
