# ZONA DE SACRIFÍCIO - Produção Teatral

## 🎭 Visão Geral do Projeto

Uma homepage imersiva, interativa e responsiva para a produção teatral **"ZONA DE SACRIFÍCIO"** - uma denúncia crítica sobre as consequências da mineração em Minas Gerais, Brasil. Este projeto é uma experiência cinematográfica na web com design moderno, animações sofisticadas e suporte multi-idioma.

---

## 📋 Arquivos Inclusos

```
homePage ZS/
├── index.html              # Estrutura HTML semântica
├── styles.css              # Estilos responsivos e animações
├── script.js               # Lógica interativa (Vanilla JS)
├── translations.js         # Sistema multi-idioma (PT, ES, EN, FR)
├── README.md              # Este arquivo
├── img/                   # Pasta de imagens e vídeos
│   ├── hero-carrusel.png
│   ├── hero-carrusel (2).png
│   ├── hero-carrusel (3).png
│   ├── hero-carrusel (4).png
│   ├── equi.png
│   ├── euipe.jpg
│   ├── caro.png
│   ├── caro1.png
│   ├── caro2.png
│   ├── caro4.png
│   ├── foto1.png
│   ├── prensa.jpg
│   └── [vídeos .mp4]
└── audio/                 # Pasta de áudio (adicionar trilha sonora)
    └── soundtrack.mp3
```

---

## 🚀 Instruções de Inicialização

### Requisitos Mínimos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desenvolvimento)
- Editor de texto/IDE (VS Code recomendado)

### Método 1: Uso Local Direto
1. Abra o arquivo `index.html` diretamente no navegador
2. Todos os recursos devem carregar corretamente se na mesma pasta

### Método 2: Servidor Local (Recomendado)

**Python 3:**
```bash
cd "c:\Users\ebanb\Desktop\homePage ZS"
python -m http.server 8000
# Acesse: http://localhost:8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (npm):**
```bash
npx http-server
# Acesse: http://localhost:8080
```

**VS Code Live Server:**
1. Instale a extensão "Live Server" de Ritwick Dey
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

---

## 🎨 Estrutura de Design

### Paleta de Cores
```
--color-primary: #C41E3A    /* Vermelho Sangue - Principal */
--color-secondary: #8B0000  /* Vermelho Escuro */
--color-accent: #DC143C    /* Carmesim */
--color-bg-dark: #0a0a0a   /* Cinza Muito Escuro */
--color-bg-darker: #000000 /* Preto Puro */
--color-text-primary: #ffffff /* Branco */
--color-text-secondary: #cccccc /* Cinza Claro */
```

### Tipografia
- **Font Family Principal:** Segoe UI, Tahoma, Geneva, sans-serif
- **Tamanhos Responsivos:** Usando `clamp()` para escalabilidade
- **Efeito Liquid Text:** Animate gradient com animations personalizadas

### Efeitos Visuais
- 🎬 **Film Grain Overlay:** Textura de filme animada
- 🌀 **Vignette Effect:** Escurecimento nas bordas
- ✨ **Spotlight Cursor:** Efeito de iluminação ao passar mouse (desktop)
- 🎪 **Parallax Scrolling:** Movimento em profundidade
- 🔄 **3D Carousel:** Rotação 3D com transformação B&W para cor

---

## 📊 Guia de Customização

### 1. Adicionar/Atualizar Imagens

**Localização:** `img/` folder

**Para o Hero Carousel:**
- Abra `index.html` e localize a seção `<!-- Hero Section -->`
- Modifique os `data-srcset` attribute:

```html
<div class="carousel-item">
    <img src="img/sua-imagem.png" alt="Descrição" data-srcset="img/sua-imagem.png">
    <div class="carousel-overlay"></div>
</div>
```

**Requisitos de Imagem:**
- Formato: JPG, PNG ou WebP
- Dimensões: Mínimo 1200x800px (16:9 aspect ratio)
- Otimização: Comprimir antes de usar (https://tinypng.com)

### 2. Adicionar/Atualizar Vídeos

**Localização:** `img/` folder

**No HTML:**
```html
<div class="video-item">
    <div class="video-thumbnail">
        <img src="img/video-thumbnail.jpg" alt="Video" loading="lazy">
        <div class="play-overlay">
            <svg viewBox="0 0 24 24" width="48" height="48">
                <path fill="currentColor" d="M8 5v14l11-7z"/>
            </svg>
        </div>
    </div>
    <p>Título do Vídeo</p>
</div>
```

### 3. Adicionar Trilha Sonora

**Localização:** `audio/soundtrack.mp3`

1. Exporte sua trilha sonora em MP3
2. Salve como `soundtrack.mp3` na pasta `audio/`
3. O player de áudio flutuante aparecerá automaticamente

**Alternativa:** Usar Vimeo/YouTube URLs:
```html
<audio id="backgroundAudio" preload="none">
    <source src="audio/seu-arquivo.mp3" type="audio/mpeg">
</audio>
```

### 4. Editar Conteúdo (Textos)

#### Opção A: Editar Diretamente no HTML
Abra `index.html` e encontre o conteúdo português original. Edite conforme necessário.

#### Opção B: Atualizar Todas as Traduções
Abra `translations.js` e modifique os valores:

```javascript
const translations = {
    pt: {
        'nav.hero': 'seu texto em português',
        'nav.synopsis': 'seu texto',
        // ... mais traduções
    },
    es: {
        'nav.hero': 'su texto en español',
        // ...
    },
    en: {
        'nav.hero': 'your text in english',
        // ...
    },
    fr: {
        'nav.hero': 'votre texte en français',
        // ...
    }
};
```

### 5. Adicionar Nova Seção

1. Adicione o HTML na seção apropriada em `index.html`
2. Adicione estilos CSS em `styles.css` (seguindo a estrutura comentada)
3. Se tiver conteúdo multi-idioma, adicione as chaves em `translations.js`
4. Adicione JavaScript em `script.js` se necessário animações/interações

**Exemplo de Nova Seção:**
```html
<section class="new-section" id="new-section">
    <div class="section-container">
        <h2 class="section-title liquid-text" data-i18n="newsection.title">NOVA SEÇÃO</h2>
        <p data-i18n="newsection.content">Conteúdo adaptável</p>
    </div>
</section>
```

---

## 🌍 Sistema Multi-Idioma

### Idiomas Suportados
- 🇧🇷 **Português (PT-BR)** - Padrão
- 🇪🇸 **Espanhol (ES)**
- 🇺🇸 **Inglês (EN)**
- 🇫🇷 **Francês (FR)**

### Como Funciona

1. **Data Attributes:** Cada elemento de texto tem `data-i18n="chave"`
```html
<p data-i18n="synopsis.content">Texto português padrão</p>
```

2. **Seletor de Idioma:** Clique nos ícones de bandeira na navbar
3. **Armazenamento:** Idioma selecionado é salvo em `localStorage`
4. **Sem Reload:** Mudança de idioma é instantânea, sem recarregar página

### Adicionar Novo Idioma

1. Abra `translations.js`
2. Adicione um novo objeto de idioma:
```javascript
const translations = {
    // ... idiomas existentes ...
    de: {  // Código do idioma
        'nav.hero': 'Startseite',
        'nav.synopsis': 'Inhaltsangabe',
        // ... todas as outras chaves
    }
};
```

3. Em `index.html`, adicione o botão de língua:
```html
<button class="lang-btn" data-lang="de" title="Deutsch">
    <img src="[bandeira alemanha SVG ou URL]" alt="Deutsch">
</button>
```

---

## 🎬 Recursos Interativos em Detalhes

### 1. Carousel Hero (Auto-Play)
- **Intervalo:** 5 segundos por slide
- **Controles:** Setas, pontos indicadores
- **Mobile:** Touch gestures suportados
- **Pausar:** Ao passar o mouse

### 2. 3D Photo Carousel
- **Rotação:** 60° por clique
- **Filtros:** B&W por padrão, cor ao ativar
- **Auto-Rotation:** A cada 4 segundos
- **Efeito:** CSS 3D Transforms

### 3. Spotlight Cursor
- **Apenas Desktop:** Desativado em touch devices
- **Performance:** Usando requestAnimationFrame otimizado
- **Zoom Effect:** Imagens ampliam ao passar cursor

### 4. Scroll Effects
- **Progress Bar:** Linha vermelha no topo
- **Parallax Background:** Movimento calmo
- **Fade-in Animations:** Ao rolar pela página
- **Back-to-Top:** Botão flutuante (após 300px)

### 5. Audio Player
- **Posição:** Botão flutuante inferior direito
- **Autoplay:** Desativado por padrão (respeita políticas do navegador)
- **Controle:** Play/Pause com ícone visual

### 6. Formulário de Depoimentos
- **Validação:** Email, nome, mensagem
- **Armazenamento:** localStorage (local) ou backend
- **Feedback:** Mensagens de sucesso/erro
- **Multi-idioma:** Labels em português/espanhol/inglês/francês

---

## ⚙️ Configuração Técnica Avançada

### Otimizações de Performance

**Lazy Loading:**
```html
<!-- Imagens carregam apenas ao ficar visíveis -->
<img src="" data-srcset="img/imagem.png" loading="lazy">
```

**Code Splitting:** JavaScript modularizado em seções

**Asset Optimization:**
- Imagens: Usar WebP com fallback PNG/JPG
- CSS: Minificado em produção
- JavaScript: Throttle/Debounce para eventos

### SEO Otimizado

```html
<!-- Em index.html -->
<meta name="description" content="...">
<meta property="og:title" content="ZONA DE SACRIFÍCIO">
<meta property="og:image" content="img/hero-carrusel.png">
<!-- Schema.org Structured Data recomendado -->
```

### Acessibilidade (WCAG 2.1 AA)

✅ Implementado:
- Semantic HTML5 (`<section>`, `<nav>`, `<main>`)
- ARIA Labels (`aria-label`, `aria-labelledby`)
- Keyboard Navigation (Tab, Enter, Esc)
- Focus Indicators
- Sufficient Color Contrast
- Skip Links
- Respeto por `prefers-reduced-motion`

---

## 🐛 Troubleshooting

### Imagens não carregam
**Solução:** Verifique caminho relativo. Deve ser `img/nome-arquivo.extensão`

### Áudio não toca
**Solução:** 
1. Verifique se `audio/soundtrack.mp3` existe
2. Alguns navegadores exigem interação do usuário antes de tocar
3. Clique no botão de áudio flutuante

### Tradução não funciona
**Solução:** 
1. Limpe localStorage: `localStorage.clear()`
2. Recarregue página
3. Verifique console (F12) para erros

### Carousel ficar travado
**Solução:** 
1. Verifique console para erros JS
2. Limpe cache do navegador
3. Atualize página com Ctrl+F5

### Mobile layout incorreto
**Solução:** 
1. Use `Ctrl+M` (Chrome Dev Tools)
2. Selecione dispositivo específico
3. Verifique viewport meta tag

---

## 📱 Compatibilidade

### Navegadores Testados
- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (suporte limitado - fallbacks aplicados)

### Dispositivos
- ✅ Desktop (1920x1080+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

### Conexão de Internet
- Mínimo: 3G (recomendado para melhor experiência)
- Imagens otimizadas para velocidades mais lentas

---

## 📊 Estrutura de Dados - Formulário

Depoimentos salvos em localStorage:
```javascript
{
    "name": "Nome da Pessoa",
    "email": "email@exemplo.com",
    "message": "Mensagem do depoimento",
    "timestamp": "2024-02-09T15:30:00Z",
    "language": "pt"
}
```

Para migrar para banco de dados, modifique `script.js` linha ~280:
```javascript
// Enviar para backend
fetch('/api/testimonials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
```

---

## 🔒 Segurança & GDPR

### Implementado
- ✅ Validação de formulários
- ✅ Sanitização de entrada (proteção XSS)
- ✅ localStorage apenas para preferências locais
- ✅ Sem rastreamento externo
- ✅ HTTPS recomendado em produção

### Para Hosting
1. Use HTTPS (certificado SSL)
2. Configure CORS se necessário
3. Valide e sanitize dados no backend
4. Implemente GDPR cookie banner se necessário

---

## 🚢 Deployment / Hospedagem

### Opções Populares

**GitHub Pages** (Gratuito)
```bash
# Crie repositório em github.com
# Comite os arquivos
git push origin main
# Ative em Settings > Pages
```

**Netlify** (Gratuito + Premium)
```bash
# Deploy automático via GitHub
# ou Drag-and-drop folder
```

**Vercel** (Gratuito + Premium)
```bash
# Sync com repositório GitHub
npm i -g vercel
vercel
```

**Servidor Web Tradicional**
- Copie todos os arquivos para pasta pública
- Configure rewrite de URL para SPA (se necessário)
- Certifique-se de gzip/brotli compression

---

## 📚 Documentação Adicional

### Recursos Úteis
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web)
- [CSS-Tricks](https://css-tricks.com/)
- [Web Accessibility](https://www.w3.org/WAI/)
- [Responsividade](https://web.dev/responsive-web-design-basics/)

### Ferramentas Recomendadas
- **Editor:** VS Code + Live Server
- **Imagens:** TinyPNG, ImageOptim
- **Testes:** Chrome DevTools, Lighthouse
- **Validação:** W3C Markup Validator

---

## 📝 Notas Técnicas

### Arquitetura
- **Pattern:** Mobile-first responsive design
- **CSS:** Variáveis CSS + Grid/Flexbox
- **JavaScript:** Vanilla JS (sem dependências)
- **Performance:** IndexedDB-ready, Lazy loading

### Browser APIs Utilizadas
- `localStorage` - Preferências do usuário
- `IntersectionObserver` - Animações ao scroll
- `requestAnimationFrame` - Smooth animations
- `CSS Grid` / `CSS Flexbox` - Layout
- `CSS Transforms 3D` - 3D carousel
- `Web Audio` - Reprodução de áudio

---

## 🎨 Customização Avançada

### Mudar Cores
Edite root variables em `styles.css`:
```css
:root {
    --color-primary: #C41E3A;  /* Mude aqui */
    --color-secondary: #8B0000;
    /* Mais variáveis... */
}
```

### Mudar Tipografia
```css
body {
    font-family: 'Sua Fonte', sans-serif; /* Adicione fonte customizada */
}

@import url('https://fonts.googleapis.com/css2?family=YourFont');
```

### Adicionar Animações Customizadas
```css
@keyframes minhaAnimacao {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
}

.elemento {
    animation: minhaAnimacao 1s ease-out;
}
```

---

## 📞 Suporte & Contribuições

### Reportar Bugs
1. Abra browser DevTools (F12)
2. Procure por erros no Console
3. Anote o erro e dispositivo/navegador
4. Crie issue com detalhes

### Sugestões
- Melhorias de performance
- Novos idiomas
- Acessibilidade adicional
- Design updates

---

## 📄 Licença

Projeto criado para **ZONA DE SACRIFÍCIO** - 2024

---

## ✨ Features Implemented

✅ Mobile-First Responsive Design
✅ Multi-Language System (PT/ES/EN/FR)
✅ Dark Cinematic Theme com Film Grain
✅ Liquid Text Effect (Título)
✅ Spotlight Cursor com Zoom
✅ Auto-Play Hero Carousel
✅ 3D Photo Carousel (B&W → Color)
✅ Parallax Scrolling
✅ Audio Player Integrado
✅ Form com Validação
✅ Lazy Loading
✅ Scroll Progress Indicator
✅ Accessibility (WCAG 2.1 AA)
✅ Particle Effects
✅ Smooth Animations
✅ SEO Optimized
✅ Performance Optimized

---

**Última Atualização:** 9 de Fevereiro de 2024

**Status:** Production Ready ✅

---

Desenvolvido com ❤️ para a causa ambiental.

*ZONA DE SACRIFÍCIO - Uma denúncia crítica sobre a devastação da mineração em Minas Gerais* 🎭
#   z o n a d e a c r i f i c i o  
 