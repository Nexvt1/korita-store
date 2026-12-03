# Especificação Técnica — Sistema de Contas e Autenticação KORITA

## 1. Visão Geral e Objetivo
Implementa cadastro real de contas, autenticação com validação de e-mail e senha, gerenciamento de perfil e isolamento de pedidos por usuário na loja **KORITA**, persistindo contas e sessões localmente no navegador.

## 2. Arquitetura e Componentes
- `js/store.js`:
  - `korita_users_v1` (`localStorage`): base persistente de contas registradas.
  - `hashPassword(password)`: hash criptográfico SHA-256 via Web Crypto API (`crypto.subtle`) com fallback determinístico em contextos não-HTTPS.
  - `registerAccount()`, `authenticate()`, `updateProfile()`, `changePassword()`, `getUserOrders()`, `logout()`.
- `js/app.js`:
  - `renderAccountHeaderButton()`: substitui o ícone genérico de perfil no header por um avatar circular com as iniciais do usuário quando autenticado.
  - `renderAccountModal()`: fluxo com abas **Entrar** / **Criar Conta** (deslogado) e **Meus Pedidos** / **Favoritos** / **Meus Dados** (logado).
- `js/checkout.js`:
  - `resetCheckout()` pré-preenche automaticamente nome, e-mail, CPF, telefone e endereço salvo da conta autenticada; ao finalizar pedido, atualiza o endereço padrão na conta.

## 3. Fluxo de Execução
1. **Cadastro:** Usuário preenche nome, e-mail, CPF/WhatsApp opcionais, senha (mín. 6 caracteres) e confirmação. O store verifica duplicidade de e-mail, gera o hash da senha, salva em `korita_users_v1` e inicia a sessão.
2. **Login:** Usuário informa e-mail e senha. O store localiza a conta e compara o hash SHA-256; retorna erro específico caso o e-mail não exista ou a senha não confira.
3. **Sessão e Perfil:** O header exibe as iniciais do usuário. Na área logada, pedidos são filtrados pelo e-mail da conta e o usuário pode editar dados cadastrais ou trocar a senha validando a senha atual.

## 4. O Porquê das Decisões
- **SHA-256 no client-side:** Evita armazenar senhas em texto puro no `localStorage`, mantendo o fluxo realista sem exigir servidor backend.
- **Separação entre `korita_users_v1` e `korita_store_state_v1`:** Permite encerrar a sessão (`logout`) sem apagar as contas cadastradas, possibilitando fazer login novamente com a mesma conta ou alternar entre várias contas.

## 5. Pontos de Atenção e Evoluções Futuras
- Em ambiente de produção, mover autenticação, hashing (bcrypt/Argon2) e emissão de sessão (JWT/HttpOnly cookie) para um backend dedicado ou provedor como Supabase Auth / Firebase Auth.
