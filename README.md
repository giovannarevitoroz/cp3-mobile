# Projeto de Gerenciamento Escolar

A proposta deste projeto é gerenciar uma escola de forma eficaz e intuitiva. Tanto gestores quanto alunos utilizam o aplicativo para tornar essa experiência mais ágil
Este projeto é feito com [Expo](https://expo.dev/)

# Acesso rápido (credenciais de teste)

Para testar rapidamente, use as credenciais abaixo na tela de Login do app:

```
Login (e-mail): 1234teste@gmail.com
Senha: 1234567
```

Se o login não funcionar, crie a conta com o mesmo e-mail e senha na tela "Não tem conta? Clique aqui" ou habilite o provedor Email/Senha no Firebase (veja "Solução de problemas").

# Configurando o projeto

Após clonar o repositório, rode o comando para instalar os pacotes:

`npm install`

Na raiz do seu projeto, crie um arquivo `.env.local` e defina as seguintes variáveis de ambiente:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=<sua configuração do firebase>
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=<sua configuração do firebase>
EXPO_PUBLIC_FIREBASE_PROJECT_ID=<sua configuração do firebase>
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=<sua configuração do firebase>
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<sua configuração do firebase>
EXPO_PUBLIC_FIREBASE_APP_ID=<sua configuração do firebase>
EXPO_PUBLIC_MAPBOX_KEY=<sua chave de API do Mapbox>
```

**Observação:** Para obter sua chave de API do Mapbox:

1. Acesse [https://account.mapbox.com/](https://account.mapbox.com/)
2. Crie uma conta ou faça login
3. Vá em "Access tokens" e crie um novo token ou use o token padrão
4. Copie o token e cole na variável `EXPO_PUBLIC_MAPBOX_KEY`

# Rodando o projeto

1. Instale dependências

```bash
npm install
```

2. Inicie o servidor do Expo

```bash
npx expo start
```

3. Para rodar no Android

```bash
npm run android
```

4. Para rodar no iOS (apenas macOS)

```bash
npm run ios
```

5. Para rodar no navegador (Web)

```bash
npm run web
```

## Firestore e Authentication (Firebase)

Certifique-se de que seu projeto Firebase está configurado:

- Firestore Database criado (Build > Firestore Database > Criar banco de dados)
- Provedor de autenticação Email/Senha habilitado (Build > Authentication > Métodos de login > Email/senha)

Regras básicas (modo desenvolvimento):

```javascript
rules_version = '2';
service cloud.firestore {
	match /databases/{database}/documents {
		match /users/{userId} {
			allow read, write: if request.auth != null && request.auth.uid == userId;
		}
	}
}
```

## Solução de problemas

- Não consigo logar com as credenciais de teste:
  - Verifique se o provedor Email/Senha está habilitado no Firebase Console (Authentication > Métodos de login)
  - Tente criar a conta no próprio app com o e-mail `1234teste@gmail.com` e senha `1234567`
  - Confirme se as variáveis de ambiente do Firebase estão corretas em `.env.local`
- Erro de chave do Mapbox:
  - Confirme a variável `EXPO_PUBLIC_MAPBOX_KEY` em `.env.local`
  - Reinicie o servidor do Expo com cache limpo (`npx expo start -c`)
