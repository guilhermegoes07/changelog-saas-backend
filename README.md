# Changelog SaaS - Backend

Este é o servidor backend para a plataforma de gerenciamento de changelogs, construído com Node.js e Express. Ele fornece a API para autenticação de usuários, gerenciamento de projetos/versões e um endpoint público para consumo dos changelogs.

## ✨ Funcionalidades

-   **Autenticação:** Cadastro e Login de usuários com tokens JWT.
-   **Gerenciamento de Projetos:** Criação e listagem de projetos por usuário.
-   **Gerenciamento de Versões:** Criação e listagem de versões (changelogs) para cada projeto.
-   **API Pública:** Um endpoint read-only que utiliza uma API Key para buscar o changelog mais recente de um projeto.
-   **Banco de Dados Simples:** Utiliza um banco de dados baseado em arquivo JSON (`node-json-db`), eliminando a necessidade de compilação nativa ou um servidor de banco de dados externo.

## 🚀 Tecnologias Utilizadas

-   **Node.js**
-   **Express.js**
-   **node-json-db** como banco de dados
-   **jsonwebtoken (JWT)** para autenticação
-   **bcryptjs** para hashing de senhas
-   **express-validator** para validação de requisições
-   **cors** para permitir requisições cross-origin

## 📋 Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)

## ⚙️ Instalação e Configuração

1.  Clone este repositório:
    ```bash
    git clone <url-do-seu-repositorio>
    ```

2.  Navegue até a pasta do projeto:
    ```bash
    cd changelog_backend
    ```

3.  Instale as dependências:
    ```bash
    npm install
    ```

4.  Crie um arquivo `.env` na raiz do projeto, baseado no exemplo abaixo.
    ```env
    # .env
    PORT=3000
    JWT_SECRET=sua_chave_secreta_super_longa_e_segura_aqui
    ```
    > **Importante:** Altere o valor de `JWT_SECRET` para uma string aleatória e segura.

## ▶️ Executando a Aplicação

Para iniciar o servidor, execute o seguinte comando:

```bash
npm start
```

O servidor estará rodando em `http://localhost:3000` (ou na porta que você definiu no arquivo `.env`).

## 📡 Endpoints da API

A base da URL é `/api/v1`.

-   `POST /auth/register`: Registra um novo usuário.
-   `POST /auth/login`: Autentica um usuário e retorna um token JWT.
-   `GET /projects`: (Protegido) Lista os projetos do usuário autenticado.
-   `POST /projects`: (Protegido) Cria um novo projeto.
-   `GET /projects/{projectId}/versions`: (Protegido) Lista as versões de um projeto.
-   `POST /projects/{projectId}/versions`: (Protegido) Adiciona uma nova versão a um projeto.
-   `GET /changelog/{apiKey}/latest`: (Público) Retorna o changelog mais recente de um projeto.