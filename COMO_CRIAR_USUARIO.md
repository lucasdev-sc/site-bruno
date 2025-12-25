# Como Criar Usuário Admin

## Passos para criar seu usuário de login:

1. **Edite o arquivo** `scripts/003_create_admin_user.sql`
   - Substitua `'seu-email@example.com'` pelo seu email (aparece 3 vezes no arquivo)
   - Substitua `'sua-senha-segura'` pela senha que você quer usar

2. **Execute o script**
   - O script será executado automaticamente quando você abrir o projeto
   - Ou você pode clicar em "Run Script" na interface

3. **Faça login**
   - Acesse `/auth/login`
   - Use o email e senha que você definiu no script

## Para criar mais usuários no futuro:

Você pode executar este comando SQL diretamente no Supabase (substitua os valores):

```sql
INSERT INTO auth.users (
  instance_id, id, aud, role, email, 
  encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token,
  recovery_token, email_change_token_new, email_change
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'novo-email@example.com',
  crypt('nova-senha', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  now(), now(), '', '', '', ''
);

INSERT INTO auth.identities (
  id, user_id, identity_data, provider,
  last_sign_in_at, created_at, updated_at
)
VALUES (
  gen_random_uuid(),
  (SELECT id FROM auth.users WHERE email = 'novo-email@example.com'),
  jsonb_build_object('sub', (SELECT id::text FROM auth.users WHERE email = 'novo-email@example.com')),
  'email',
  now(), now(), now()
);
```

## Importante:
- A senha será criptografada automaticamente com bcrypt
- Não há limite de usuários, você pode criar quantos precisar
- Todos os usuários terão acesso ao painel admin
