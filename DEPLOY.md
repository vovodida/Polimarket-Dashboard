# Whale Tracker Pro — Deploy Guide

## ✅ Opções de hospedagem gratuita (arraste a pasta `dist/`)

### 1. Netlify (recomendado — mais fácil)
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `dist/` para a área indicada
3. Pronto — URL pública em segundos

### 2. Vercel
1. Acesse https://vercel.com/new
2. "Deploy from CLI" ou importe o projeto completo
3. `npm i -g vercel && vercel --prod` na raiz do projeto

### 3. GitHub Pages
1. Push do repositório no GitHub
2. Settings → Pages → Source: GitHub Actions
3. Use o workflow padrão do Vite

### 4. Cloudflare Pages
1. Acesse https://pages.cloudflare.com
2. Conecte o repositório → Build command: `npm run build` → Output: `dist`

### 5. Servidor próprio / VPS
```bash
# Nginx — coloque o conteúdo de dist/ em /var/www/html
cp -r dist/* /var/www/html/
```

## Estrutura dos arquivos prontos
```
dist/
├── index.html         (0.7 KB)
└── assets/
    ├── index-*.js     (220 KB — bundle completo)
    └── index-*.css    (0.08 KB)
```

## Atualizar dados
Os dados das carteiras estão em `src/App.jsx` no array `TRADERS`.
Após editar, rode `npm run build` e faça o deploy novamente.
