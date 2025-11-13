# 😴 DreamTrack - Aplicativo de Monitoramento do Sono

**DreamTrack** é um aplicativo moderno, intuitivo e visualmente atraente, projetado para ajudar você a monitorar e melhorar a qualidade do seu sono. Com foco em bem-estar, usabilidade e confiabilidade dos dados, o DreamTrack oferece uma experiência completa para transformar suas noites de sono.

---

## ✨ Funcionalidades Principais

### 🎵 Ambiente Sonoro Relaxante
- **Biblioteca Extensa**: Escolha entre músicas relaxantes, ruídos brancos e sons da natureza
- **Categorias Organizadas**: Natureza, Música, Ruído Branco, Ambiente
- **Playlists Personalizadas**: Crie suas próprias combinações de sons
- **Timer Automático**: Configure desligamento automático em 15, 30, 45 ou 60 minutos
- **Controle de Volume**: Ajuste o volume diretamente no aplicativo

### 🔔 Lembretes Inteligentes de Hora de Dormir
- **Notificações Personalizadas**: Receba lembretes no horário ideal para dormir
- **Mensagens Motivacionais**: Diferentes mensagens educativas sobre higiene do sono
- **Configuração Flexível**: Escolha o horário que funciona melhor para você
- **Teste de Notificação**: Verifique se as notificações estão funcionando corretamente

### 🔊 Detecção de Ruídos Durante a Noite
- **Monitoramento Automático**: Detecta roncos, fala noturna e movimentos
- **Classificação Inteligente**: Categoriza automaticamente os tipos de ruído
- **Intensidade Medida**: Registra o nível de intensidade de cada ruído
- **Histórico Completo**: Visualize todos os ruídos detectados durante a noite
- **Gráficos em Tempo Real**: Acompanhe os ruídos enquanto você dorme

### 📊 Análise da Qualidade do Sono
- **Estatísticas Detalhadas**: Duração média, qualidade, consistência
- **Comparação com Metas**: Veja se está atingindo suas metas de sono
- **Indicadores de Qualidade**: Score de qualidade baseado em múltiplos fatores
- **Melhor Noite**: Destaque para sua melhor sessão de sono
- **Histórico Recente**: Visualize suas últimas 5 noites
- **Curiosidades**: Aprenda fatos interessantes sobre o sono

### ✨ Benefícios para a Saúde
- **8 Benefícios Desbloqueáveis**: Conquiste benefícios mantendo bons hábitos
- **Sistema de Progresso**: Acompanhe quantos benefícios você já conquistou
- **Condições Claras**: Saiba exatamente o que precisa fazer para conquistar cada benefício
- **Benefícios Incluem**:
  - 🧠 Memória Aprimorada
  - 🛡️ Sistema Imunológico Forte
  - 😊 Humor Equilibrado
  - ⚡ Produtividade Aumentada
  - ❤️ Saúde Cardiovascular
  - ⚖️ Controle de Peso
  - 🌟 Longevidade
  - ✨ Redução de Inflamação

### ⚙️ Configurações Personalizadas
- **Perfil do Usuário**: Configure nome, idade e meta de sono
- **Meta de Sono Ajustável**: Defina quantas horas você quer dormir (6-10 horas)
- **Dicas de Higiene do Sono**: Acesse 10+ recomendações para melhorar seu sono

---

## 🚀 Tecnologias Utilizadas

- **React 18**: Biblioteca JavaScript para interfaces
- **TypeScript**: Tipagem estática para código mais seguro
- **Vite**: Build tool extremamente rápida
- **Tailwind CSS**: Framework CSS utilitário para design moderno
- **Web APIs**:
  - **Notification API**: Para lembretes inteligentes
  - **Web Audio API**: Para reprodução de sons relaxantes
  - **MediaDevices API**: Para detecção de ruídos
  - **LocalStorage**: Para persistência de dados local

---

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 16+ instalado
- npm ou yarn

### Passos

1. **Clone o repositório**:
```bash
git clone <url-do-repositório>
cd Teste-aplicativo-miguel
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**:
```bash
npm run dev
```

4. **Acesse no navegador**:
```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
npm run preview
```

---

## 🎨 Design e UX

### Princípios de Design
- **Glass Morphism**: Interface moderna com efeito de vidro
- **Gradientes Suaves**: Cores que evocam tranquilidade
- **Responsivo**: Funciona perfeitamente em desktop e mobile
- **Acessível**: Contraste adequado e navegação intuitiva
- **Animações Sutis**: Feedback visual sem distrair

### Paleta de Cores
- **Primária**: Tons de azul (#0ea5e9) - Calma e confiança
- **Escuro**: Tons de cinza escuro (#0f172a) - Ambiente noturno
- **Acentos**: Verde para sucesso, Vermelho para alertas

---

## 📱 Como Usar

### 1. Monitorar Seu Sono
1. Vá para a aba **Monitor** (🌙)
2. Clique em **Iniciar Monitoramento**
3. Conceda permissão ao microfone quando solicitado
4. Deixe o dispositivo próximo enquanto dorme
5. Ao acordar, clique em **Finalizar Monitoramento**

### 2. Usar Sons Relaxantes
1. Vá para a aba **Sons** (🎵)
2. Escolha uma categoria ou navegue por todos
3. Clique em um som para reproduzir
4. Ajuste o volume conforme necessário
5. Configure um timer se desejar desligamento automático

### 3. Analisar Seu Sono
1. Vá para a aba **Análise** (📊)
2. Veja suas estatísticas médias
3. Confira sua melhor noite de sono
4. Leia as recomendações personalizadas
5. Explore seu histórico recente

### 4. Conquistar Benefícios
1. Vá para a aba **Benefícios** (✨)
2. Veja quais benefícios você já conquistou
3. Leia as condições dos benefícios pendentes
4. Mantenha bons hábitos para desbloquear todos

### 5. Configurar Lembretes
1. Vá para a aba **Config** (⚙️)
2. Ative os lembretes inteligentes
3. Configure o horário desejado
4. Teste a notificação
5. Conceda permissão de notificações ao navegador

---

## 🔐 Privacidade e Segurança

- **Dados Locais**: Todos os dados são armazenados apenas no seu dispositivo
- **Sem Servidor**: Não enviamos nenhum dado para servidores externos
- **Sem Rastreamento**: Não coletamos informações pessoais
- **Controle Total**: Você pode limpar seus dados a qualquer momento

---

## 🌟 Melhores Práticas Implementadas

### Performance
- Lazy loading de componentes
- Memoização de cálculos pesados
- Otimização de re-renders

### Código
- TypeScript para type safety
- Componentes reutilizáveis
- Context API para estado global
- Custom hooks para lógica reutilizável

### UX
- Feedback visual imediato
- Estados de loading claros
- Mensagens de erro amigáveis
- Navegação intuitiva

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Enviar pull requests

---

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

---

## 🎯 Roadmap Futuro

- [ ] Gráficos interativos de tendências
- [ ] Exportação de dados em CSV/PDF
- [ ] Integração com wearables
- [ ] Modo offline completo (PWA)
- [ ] Temas personalizáveis
- [ ] Suporte a múltiplos idiomas
- [ ] Sincronização entre dispositivos
- [ ] Comparação com média populacional

---

## 💡 Dicas para Melhor Uso

1. **Use Regularmente**: Monitore seu sono consistentemente para dados mais precisos
2. **Configure Lembretes**: Mantenha uma rotina regular de sono
3. **Experimente Sons**: Teste diferentes sons para descobrir o que funciona melhor
4. **Leia as Dicas**: Implemente as recomendações de higiene do sono
5. **Acompanhe Progresso**: Verifique suas estatísticas semanalmente

---

## 📞 Suporte

Para dúvidas, sugestões ou problemas, abra uma issue no repositório.

---

**Desenvolvido com ❤️ para ajudar você a dormir melhor e viver melhor!**

---

## 🙏 Agradecimentos

- Freesound.org pelos sons de exemplo
- Comunidade React e TypeScript
- Todos os contribuidores de código aberto

---

*Última atualização: 2025*
