-- Criar usuário admin no Supabase Auth
-- IMPORTANTE: Substitua 'seu-email@example.com' e 'sua-senha-segura' pelos seus dados reais

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  recovery_token,
  email_change_token_new,
  email_change
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'seu-email@example.com', -- MUDE AQUI
  crypt('sua-senha-segura', gen_salt('bf')), -- MUDE AQUI
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  now(),
  now(),
  '',
  '',
  '',
  ''
);

-- Criar identidade para o usuário
INSERT INTO auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  last_sign_in_at,
  created_at,
  updated_at
)
VALUES (
  gen_random_uuid(),
  (SELECT id FROM auth.users WHERE email = 'seu-email@example.com'), -- MUDE AQUI para o mesmo email acima
  jsonb_build_object('sub', (SELECT id::text FROM auth.users WHERE email = 'seu-email@example.com')),
  'email',
  now(),
  now(),
  now()
);
