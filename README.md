# Tropa Gestão 2.0 — homologação
React + FastAPI + PostgreSQL + Firebase Authentication. Preserve a estrutura de pastas. Não publique diretamente na produção: faça backup e use uma branch e banco de homologação separados.

## Firebase
1. Crie projeto no Firebase Console, registre um aplicativo Web e copie o objeto firebaseConfig como JSON válido (chaves entre aspas).
2. Authentication > Sign-in method: habilite Email/password e Google. Facebook é opcional: configure App ID, App Secret e URI de retorno no Meta e habilite ENABLE_FACEBOOK=true.
3. Authentication > Settings > Authorized domains: adicione o domínio Render sem https.
4. Project settings > Service accounts: gere chave privada JSON. Nunca envie ao GitHub ou chat.
5. Crie seu usuário administrador no Firebase Authentication e confirme o e-mail. Copie seu UID para ADMIN_FIREBASE_UID antes do primeiro acesso à aplicação. Usuários comuns recebem DRIVER. Para promover usuário já existente, faça alteração controlada no banco após verificar UID.

## Render — Environment
DATABASE_URL = URL PostgreSQL Neon (com SSL; rotacione senhas expostas)
APP_ORIGIN = https://tropa-gestao.onrender.com (ou domínio de homologação, sem barra final)
COOKIE_SECURE = true
FIREBASE_WEB_CONFIG_JSON = objeto JSON de configuração pública Web
FIREBASE_SERVICE_ACCOUNT_JSON = conteúdo integral do JSON privado da conta de serviço
ADMIN_FIREBASE_UID = UID do administrador
ENABLE_FACEBOOK = false
INTEGRATION_CLIENT_ID = identificador de integração
INTEGRATION_CLIENT_SECRET = segredo aleatório de pelo menos 32 caracteres

Salve e faça deploy. Dockerfile na raiz. Não use DB_PATH. As tabelas existentes são alteradas de forma aditiva; não são apagadas. Cadastros legados não são vinculados automaticamente por e-mail. Após verificar a identidade e fazer backup, um operador autorizado deve vincular o UID Firebase correto ao registro legado no SQL Editor (UPDATE users SET firebase_uid = 'UID_VERIFICADO', password = NULL WHERE id = ID_VERIFICADO AND firebase_uid IS NULL;). Para administrador legado, atribua role='ADMIN' somente após verificação. Senhas antigas não são migradas; use recuperação de senha Firebase ou novo cadastro verificado. Não reutilize a senha antiga.

## API de integração (contrato próprio, ainda não Eduzz)
POST /api/v1/auth/token com Content-Type: application/json e corpo {"client_id":"...","client_secret":"..."}. Retorna Bearer opaco válido por 900 segundos, armazenado somente como hash no banco. GET /api/v1/integration/health com Authorization: Bearer TOKEN. Não concede acesso financeiro. Webhooks, assinaturas e contrato oficial Eduzz ainda pendentes. Não é implementação completa OAuth2. Configure rate limiting antes de exposição comercial.

## Homologação obrigatória
Teste cadastro, verificação, recuperação, login Google/Facebook, logout, dois motoristas isolados, acesso ADMIN, respostas 401/403, revogação, persistência após redeploy, metas, CSV e token expirado. A meta é um valor recorrente atual, não histórico por competência. O painel registra último login e atividade, não histórico completo de sessões. MFA administrativo, RLS, rate limiting, migrações versionadas, backups testados e revisão LGPD ainda pendentes. Build e integração real não validados neste ambiente. Não utilize dados reais antes da homologação.
