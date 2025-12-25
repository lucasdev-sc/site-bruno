# Como Configurar o Login

## Passo 1: Executar o Script SQL

1. Execute o script `scripts/004_create_simple_admin_table.sql` para criar a tabela de admins

## Passo 2: Adicionar Seu Usuário no Banco

Acesse o Supabase SQL Editor e execute:

```sql
INSERT INTO admins (email, password) 
VALUES ('seu@email.com', crypt('suasenha123', gen_salt('bf')));
```

**Substitua:**
- `seu@email.com` pelo seu email
- `suasenha123` pela sua senha

Isso vai criar seu usuário com a senha criptografada automaticamente usando bcrypt.

## Passo 3: Fazer Login

Acesse `/auth/login` e entre com o email e senha que você configurou no banco.

## Como o Sistema Funciona

- A senha é criptografada no banco usando a função `crypt()` do PostgreSQL
- O login valida a senha usando a mesma função `crypt()`
- Após o login, um cookie de sessão é criado que dura 7 dias
- A rota `/admin` está protegida e só pode ser acessada após o login
- Para sair, clique no botão "Sair" no painel admin

## Exemplo Completo

```sql
-- Adicionar admin com email admin@exemplo.com e senha minhasenha
INSERT INTO admins (email, password) 
VALUES ('admin@exemplo.com', crypt('minhasenha', gen_salt('bf')));
