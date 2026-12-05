# Minha Lista de Tarefas

Aplicação de lista de tarefas feita com React, Vite e Back4App.

## Requisitos no Back4App

1. Crie uma classe chamada `Tarefa`.
2. Crie o campo `titulo` com tipo `String`.
3. Confira as permissões da classe para permitir as operações necessárias no seu projeto.

## Executar no computador

1. Instale o Node.js.
2. Abra esta pasta no VS Code.
3. No terminal, execute `npm install`.
4. Crie um arquivo `.env` na raiz do projeto, ao lado de `package.json`.
5. Copie para o `.env` os nomes e valores do `.env.example`, preenchendo as credenciais do seu app Back4App.
6. Execute `npm run dev`.

## Testar a versão de publicação

Execute `npm run build`. O Vite cria a pasta `dist`.

## Publicar na Vercel

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Root Directory: `./`

Cadastre também as variáveis `VITE_APP_ID` e `VITE_REST_KEY` nas configurações do projeto na Vercel. Use os valores do seu próprio aplicativo Back4App. Depois de adicionar ou alterar variáveis, faça um novo deploy.

## Importante

Nunca envie o arquivo `.env` ao GitHub. O `.gitignore` deste projeto já o exclui do controle de versão. O `.env.example` contém apenas nomes de variáveis e valores de exemplo.
