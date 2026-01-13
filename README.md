App Helia Completo

🛠 1. Configuração do Ambiente
[x] Iniciar novo projeto Expo/React Native.

[x] Limpar estrutura inicial: pnpm run reset-project.

[x] Instalar dependências básicas

🏠 2. Estrutura de Navegação Inicial
[x] Criar a página principal (index.tsx).

[x] Configurar ícones do Phosphor Icons no menu inferior.

🔐 3. Autenticação (Login & Signup)
[x] Criar pasta (auth) dentro de app/ para agrupar as rotas de acesso.

[] Tela de Login: Criar app/(auth)/login.tsx com campos de e-mail e senha.

[ ] Tela de Cadastro: Criar app/(auth)/signup.tsx.

[ ] Configurar lógica de validação simples ou integração com Firebase/Supabase.

📂 4. Reestruturação do Fluxo de Entrada
Para garantir que o app sempre decida se o usuário vai para o Login ou para a Home:

[ ] Layout de Entrada: Criar um \_layout.tsx dentro da raiz da pasta app para gerenciar o estado de autenticação (AuthGuard).

[ ] Ponto de Partida: Configurar o app/index.tsx como a tela de "Splah" ou "Boas-vindas" que redireciona o usuário.

[ ] Organização de Pastas:

app/(auth)/: Telas de pré-login.

app/(tabs)/: Telas principais após o login.

Bibliotecas Usadas

Icons : https://phosphoricons.com/
