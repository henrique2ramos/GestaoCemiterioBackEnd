# Gestão de Cemitério — Backend

API do sistema de gestão de cemitério. Permite consultar e administrar falecidos, quadras e lotes. Foi desenvolvida com Next.js, TypeScript, PostgreSQL e Drizzle ORM; as imagens são armazenadas no Supabase Storage.

## Requisitos

- Node.js e npm
- Banco de dados PostgreSQL
- Projeto Supabase com um bucket público chamado `falecidos` para as imagens

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo de ambiente a partir do exemplo:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Configure as variáveis em `.env.local`:

   | Variável | Descrição |
   | --- | --- |
   | `DATABASE_URL` | URL PostgreSQL usada pela aplicação |
   | `DIRECT_DATABASE_URL` | URL direta do PostgreSQL para migrations; se omitida, usa `DATABASE_URL` |
   | `AUTH_SECRET` | Segredo usado para assinar os tokens JWT |
   | `ALLOWED_ORIGINS` | Origens autorizadas, separadas por vírgula |
   | `SEED_ADMIN_EMAIL` | E-mail da conta administrativa criada pelo seed |
   | `SEED_ADMIN_PASSWORD` | Senha da conta administrativa; defina antes de executar o seed |
   | `SUPABASE_URL` | URL do projeto Supabase |
   | `SUPABASE_SECRET_KEY` | Chave secreta do Supabase, usada somente no servidor |

   Use valores próprios para o ambiente e não compartilhe nem publique `.env.local`. O seed usa credenciais padrão quando `SEED_ADMIN_PASSWORD` não está definida; por segurança, configure uma senha antes de executá-lo, especialmente em produção.

## Banco de dados

Aplique as migrations e crie os dados iniciais:

```bash
npm run db:migrate
npm run db:seed
```

O seed garante a existência das quadras de A a F e cria ou atualiza a conta administrativa conforme as variáveis de ambiente.

Comandos úteis:

```bash
npm run db:generate # gerar migration a partir das alterações no schema
npm run db:push     # sincronizar o schema diretamente (desenvolvimento)
npm run db:studio   # abrir a interface do Drizzle Studio
```

## Executar

```bash
npm run dev
```

A aplicação fica disponível em [http://localhost:3000](http://localhost:3000). Para iniciar em produção, gere o build e execute o servidor:

```bash
npm run build
npm run start
```

## API

As respostas são JSON. As rotas de consulta são públicas. Para operações de escrita, envie `Authorization: Bearer <token>`; os perfis `ADMIN` e `ATENDENTE` podem escrever. Obtenha o token em `POST /api/login`, enviando e-mail e senha em JSON:

```json
{
  "email": "admin@memorial.com",
  "password": "sua-senha"
}
```

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| `POST` | `/api/login` | Público | Autentica o usuário e retorna um token JWT |
| `GET` | `/api/falecidos` | Público | Lista falecidos; aceita filtros opcionais `loteId` e `quadraId` |
| `POST` | `/api/falecidos` | Escrita | Cadastra um falecido |
| `GET` | `/api/falecidos/:id` | Público | Consulta um falecido |
| `PUT` | `/api/falecidos/:id` | Escrita | Atualiza um falecido |
| `DELETE` | `/api/falecidos/:id` | Escrita | Remove um falecido |
| `GET` | `/api/quadras` | Público | Lista quadras e a quantidade de lotes |
| `POST` | `/api/quadras` | Escrita | Cadastra uma quadra |
| `GET` | `/api/quadras/:id` | Público | Consulta uma quadra |
| `PUT` | `/api/quadras/:id` | Escrita | Atualiza uma quadra |
| `DELETE` | `/api/quadras/:id` | Escrita | Remove uma quadra |
| `GET` | `/api/lotes` | Público | Lista lotes; aceita o filtro opcional `quadraId` |
| `POST` | `/api/lotes` | Escrita | Cadastra um lote; requer `status` de pagamento em texto |
| `GET` | `/api/lotes/:id` | Público | Consulta um lote |
| `PUT` | `/api/lotes/:id` | Escrita | Atualiza o número e/ou o `status` de um lote |
| `DELETE` | `/api/lotes/:id` | Escrita | Remove um lote |

As rotas de falecidos aceitam `application/json` e `multipart/form-data`. No envio multipart, use `imagem` para a imagem principal e repita o campo `galeria` para enviar várias imagens. Os arquivos aceitos são JPG, PNG, WEBP e GIF, com limite de 5 MB por imagem.

Erros da API são retornados em JSON no formato `{ "erro": "..." }`.

## Verificações

```bash
npm run lint
npm run typecheck
```
