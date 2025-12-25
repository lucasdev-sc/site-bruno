# Como Configurar o Login

Este sistema usa autenticação customizada com tabela no banco de dados.

## Passo 1: Criar a tabela de admins

Execute o script `scripts/003_create_admin_table.sql` no seu banco de dados.

## Passo 2: Gerar o hash da sua senha

1. Acesse: `http://localhost:3000/api/hash-password?password=SUASENHA`
2. Copie o valor do campo `hash` que aparece na resposta

Exemplo:
```
http://localhost:3000/api/hash-password?password=minhasenha123
```

Resposta:
```json
{
  "password": "minhasenha123",
  "hash": "$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "instructions": "Copie o 'hash' e use no INSERT..."
}
```

## Passo 3: Inserir o admin no banco

Execute o seguinte SQL (substitua com seus dados):

```sql
INSERT INTO admins (email, password_hash) 
VALUES ('seu@email.com', 'COLE_O_HASH_AQUI');
```

Exemplo completo:
```sql
INSERT INTO admins (email, password_hash) 
VALUES ('admin@exemplo.com', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');
```

## Passo 4: Fazer login

1. Acesse: `/auth/login`
2. Entre com o email e senha que você configurou
3. Você será redirecionado para `/admin`

## Notas Importantes

- Não há página de cadastro (por segurança)
- Você adiciona novos admins direto no banco de dados
- Para trocar a senha, gere um novo hash e atualize no banco:
  ```sql
  UPDATE admins SET password_hash = 'NOVO_HASH' WHERE email = 'seu@email.com';
  ```
- A sessão dura 7 dias
- Para deslogar, clique no botão "Sair" no painel admin
