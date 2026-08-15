# Football Analysis Studio

MVP de análise futebolística com HTML, CSS e JavaScript no navegador, API serverless da Vercel e banco Supabase. Esta versão não inclui autenticação.

## Arquitetura

```text
Navegador (index.html + script.js)
          ↓ /api/data
Vercel Function (api/data.js)
          ↓ chave privada de serviço
Supabase Postgres (public.app_state)
```

A chave de serviço fica apenas nas variáveis da Vercel: ela nunca é enviada ao navegador nem deve ser adicionada ao GitHub.

## Configurar o Supabase

1. Crie um projeto em [Supabase](https://supabase.com/dashboard).
2. Abra **SQL Editor → New query**.
3. Copie e execute o conteúdo de `supabase/migrations/001_create_app_state.sql`.
4. Em **Project Settings → API**, copie:
   - **Project URL**
   - **service_role key** (mantenha esta chave privada)

## Publicar na Vercel

1. Envie os arquivos deste projeto para um repositório GitHub.
2. Em [Vercel](https://vercel.com/new), importe o repositório.
3. Em **Environment Variables**, crie as duas variáveis abaixo para Production, Preview e Development:

```text
SUPABASE_URL=https://seu-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key
```

4. Clique em **Deploy**.
5. Após o primeiro deploy, abra a URL gerada e crie um projeto de teste. Os dados aparecerão na tabela `app_state` do Supabase.

As variáveis adicionadas depois de um deploy exigem novo deploy para entrarem em vigor.

## Desenvolvimento local

```bash
npm install
npx vercel dev
```

Antes de executar localmente, duplique `.env.example` como `.env.local` e preencha os valores do Supabase. Não publique esse arquivo.

## Segurança e limites do MVP

- RLS está ativado e o acesso direto às tabelas públicas está bloqueado; apenas a API da Vercel com a chave de serviço acessa o banco.
- Como não há login, qualquer pessoa que acessar o site publicado pode ver e alterar o mesmo conjunto de dados por meio da interface. Não use dados confidenciais até adicionar autenticação e isolamento por usuário/projeto.
- Os vídeos continuam locais no navegador e não são enviados ao Supabase. Para armazená-los na nuvem, o próximo recurso seria Supabase Storage.

## Estrutura

```text
football-analysis-studio/
├── api/data.js                         # API serverless da Vercel
├── supabase/migrations/001_create_app_state.sql
├── index.html
├── style.css
├── script.js
├── package.json
├── vercel.json
├── .env.example
└── README.md
```
