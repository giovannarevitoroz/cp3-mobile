# Implementação de Perfil de Usuário

## Funcionalidades Implementadas

### 1. Tela de Configurações (`src/Components/Config/index.tsx`)

A tela de configurações agora permite ao usuário:

- Visualizar seus dados pessoais
- Editar seus dados pessoais (primeiro nome, último nome, nome de usuário, endereço)
- Obter automaticamente o endereço atual usando geolocalização
- Salvar alterações no Firestore
- Fazer logout

### 2. Campos do Perfil

Os seguintes campos estão disponíveis:

- **Primeiro Nome**: Campo editável
- **Último Nome**: Campo editável
- **Nome de Usuário**: Campo editável
- **Email**: Somente leitura (gerenciado pelo Firebase Auth)
- **Endereço**: Campo editável com opção de preenchimento automático

### 3. Integração com Mapbox

- Implementado em `src/api/mapbox.ts`
- Função `reverseGeocode()` converte coordenadas em endereço legível
- Utiliza a variável de ambiente `EXPO_PUBLIC_MAPBOX_KEY`

### 4. Integração com Firestore

- Dados do usuário são salvos na coleção `users` do Firestore
- Cada documento é identificado pelo UID do usuário autenticado
- Atualização em tempo real através do `AuthContext`

## Como Usar

### 1. Visualizar Dados

Ao abrir a tela de configurações, os dados do usuário são exibidos automaticamente.

### 2. Editar Dados

1. Clique no botão "Editar Dados"
2. Os campos ficam habilitados para edição
3. Preencha os dados desejados
4. Clique em "Salvar" para confirmar ou "Cancelar" para descartar

### 3. Obter Localização Atual

1. Entre no modo de edição
2. Clique no botão "Usar Localização Atual"
3. Conceda permissão de localização ao aplicativo
4. O endereço será preenchido automaticamente

## Configuração Necessária

### Variáveis de Ambiente

Adicione ao arquivo `.env.local`:

```env
EXPO_PUBLIC_MAPBOX_KEY=pk.your_mapbox_token_here
```

### Obter Token do Mapbox

1. Acesse [https://account.mapbox.com/](https://account.mapbox.com/)
2. Faça login ou crie uma conta
3. Vá para "Access tokens"
4. Copie seu token padrão ou crie um novo
5. Cole no arquivo `.env.local`

### Configuração do Firestore

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Selecione seu projeto
3. Vá em "Firestore Database"
4. Clique em "Criar banco de dados"
5. Escolha o modo de produção ou teste
6. Defina as regras de segurança (exemplo abaixo)

#### Regras de Segurança do Firestore (exemplo)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Permite que o usuário leia e escreva apenas seus próprios dados
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Permissões

### Android

As seguintes permissões foram adicionadas ao `app.json`:

- `ACCESS_COARSE_LOCATION`
- `ACCESS_FINE_LOCATION`

### iOS

Adicionada a chave `NSLocationWhenInUseUsageDescription` no `Info.plist`

## Estrutura de Dados no Firestore

### Coleção: `users`

```typescript
{
  firstName?: string;      // Primeiro nome
  lastName?: string;       // Último nome
  username?: string;       // Nome de usuário
  address?: string;        // Endereço completo
  email: string | null;    // Email (do Firebase Auth)
  avatar?: string;         // URL do avatar (futuro)
  gender?: string;         // Gênero (futuro)
}
```

## Fluxo de Dados

1. **Login**:

   - Usuário faz login
   - `AuthContext` busca dados do Firestore
   - Se não existir perfil, cria um básico com o email

2. **Edição**:

   - Usuário modifica campos
   - Clica em "Salvar"
   - Dados são enviados ao Firestore via `updateUserProfile()`
   - Estado local é atualizado

3. **Geolocalização**:
   - Usuário clica em "Usar Localização Atual"
   - App solicita permissão
   - Obtém coordenadas GPS
   - Envia coordenadas para Mapbox API
   - Recebe endereço formatado
   - Preenche campo automaticamente

## Dependências Adicionadas

- `expo-location`: Para obter localização do dispositivo
- `firebase/firestore`: Para integração com Firestore

## Tratamento de Erros

- Permissão de localização negada: Exibe alerta
- Erro ao obter localização: Exibe alerta
- Erro ao salvar dados: Exibe alerta
- Sucesso nas operações: Exibe snackbar de confirmação

## Melhorias Futuras

- [ ] Upload de foto de perfil
- [ ] Validação de campos
- [ ] Histórico de endereços
- [ ] Suporte a múltiplos endereços
- [ ] Integração com mapa interativo
- [ ] Autocompletar endereço durante digitação
