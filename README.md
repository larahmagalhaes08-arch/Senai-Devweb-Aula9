# Sistema de Gestão - Academia (PowerFit)

Projeto desenvolvido em React + Vite + React Router + Supabase com o tema **Violeta Glass & Profundidade**.

## Como rodar o projeto

1. Extraia o arquivo ZIP e abra a pasta `academia` no VS Code.
2. Renomeie o arquivo `.env.example` para `.env` e preencha com sua `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
3. No painel do Supabase, abra o **SQL Editor** e execute o conteúdo do arquivo `banco_supabase.sql`.
4. Em **Authentication > Users** no Supabase, crie um usuário com e-mail e senha para realizar login.
5. (Opcional) Adicione imagens próprias na pasta `public/imagens/` (`logo.png`, `capa-login.png`, `banner-sistema.png`).
6. No terminal do VS Code, execute:
   ```bash
   npm install
   npm run dev
   ```
