# Morse Trainer - Aplicativo de Treinamento de Código Morse

Um aplicativo React Native para aprender e praticar códigos Morse através de interação por toque.

## 🎯 Funcionalidades

### Tela de Referência
- Visualização completa de todos os códigos Morse (A-Z, 0-9)
- Exibição visual dos padrões em pontos e traços
- Interface organizada em cartões para fácil consulta

### Tela de Treinamento
- Desafios aleatórios de letras e números
- Sistema de entrada por toque (toque rápido = ponto, toque longo = traço)
- Feedback visual imediato
- Sistema de pontuação e precisão
- Vibração para feedback tátil

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app no seu celular (Android/iOS)

### Instalação e Execução

1. **Clone e entre no diretório:**
   ```bash
   cd morse
   ```

2. **Instale as dependências:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```

4. **Execute no dispositivo:**
   - **Celular:** Escaneie o QR code com o app Expo Go
   - **Simulador iOS:** Pressione `i` (requer Xcode)
   - **Emulador Android:** Pressione `a` (requer Android Studio)
   - **Web:** Pressione `w` para abrir no navegador

## 📱 Como Usar

### Tela de Referência
- Navegue pela lista completa de códigos Morse
- Visualize os padrões de pontos e traços para cada letra/número

### Tela de Treinamento
1. Uma letra/número será exibido aleatoriamente
2. Replique o padrão tocando na área azul:
   - **Toque rápido** (< 300ms) = Ponto (•)
   - **Toque longo** (≥ 300ms) = Traço (—)
3. Compare seu padrão com o padrão correto
4. Pressione "Verificar" para confirmar sua resposta
5. Acompanhe sua pontuação e precisão

## 🛠 Tecnologias Utilizadas

- **React Native** - Framework mobile multiplataforma
- **Expo** - Plataforma de desenvolvimento e build
- **TypeScript** - Tipagem estática para JavaScript
- **React Navigation** - Navegação entre telas
- **Expo Vector Icons** - Ícones para interface

## 📁 Estrutura do Projeto

```
morse/
├── App.tsx                 # Componente principal e navegação
├── data/
│   └── morseData.ts       # Dados dos códigos Morse
├── screens/
│   ├── ReferenceScreen.tsx # Tela de referência
│   └── TrainingScreen.tsx  # Tela de treinamento
├── assets/                 # Ícones e imagens
├── package.json           # Dependências
├── app.json              # Configuração do Expo
└── README.md             # Este arquivo
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run android` - Executa no Android
- `npm run ios` - Executa no iOS
- `npm run web` - Executa no navegador

## 📊 Características do Treinamento

- **Sistema de entrada intuitivo:** Diferencia pontos e traços por duração do toque
- **Feedback imediato:** Visual e tátil através de vibração
- **Progresso acompanhado:** Pontuação e percentual de acerto
- **Desafios aleatórios:** Evita memorização da sequência
- **Interface amigável:** Design limpo e responsivo

## 🎯 Próximas Melhorias

- [ ] Feedback sonoro (bips para pontos e traços)
- [ ] Diferentes níveis de dificuldade
- [ ] Histórico de progresso
- [ ] Modo de prática por categoria (só letras, só números)
- [ ] Personalização de cores e temas

## 🤝 Contribuição

Este projeto foi criado como uma demonstração. Sinta-se livre para fazer fork e melhorar o código!

## 📄 Licença

Projeto open source para fins educacionais.
