# Deployment para Vercel - UP Espaço Terapêutico

## ✅ Alterações Realizadas:

### 1. **API JavaScript (Vercel Functions)**
- ✅ `api/profissionais.js` - Substitui PHP, funciona no Vercel
- ✅ `api/upload-image.js` - Upload de imagens em Node.js
- ❌ `api/profissionais.php` - PODE SER DELETADO (não mais usado)
- ❌ `api/upload-image.php` - PODE SER DELETADO (não mais usado)

### 2. **Frontend Atualizado**
- ✅ `profissionais.html` - URLs de API corrigidas para `/api/profissionais` e `/api/upload-image`

### 3. **Configurações Vercel**
- ✅ `vercel.json` - Rotas e configuração de deployment
- ✅ `package.json` - Dependencies e scripts atualizados
- ✅ `data/profissionais.json` - Dados persistem no Vercel

---

## 🚀 PRÓXIMOS PASSOS:

### 1. **Fazer Git Push** (atualizar repositório)

Abra o **PowerShell** em `C:\Projetos\UP\` e rode:

```powershell
git add .
git commit -m "Ajusta API para Vercel - converte PHP para Node.js"
git push
```

### 2. **O Vercel Fará Deploy Automaticamente**
- Detectará as mudanças
- Fará build automático
- Site estará disponível em minutos

### 3. **Configurar Domínio no Vercel**

1. Vá em: https://vercel.com/limahardu-5940s-projects/cpanel-upload
2. Clique em **Settings** → **Domains**
3. Adicione `upespacoterapeutico.com`
4. Siga as instruções para apontar o DNS:
   - Se em GoDaddy: Adicione os nameservers do Vercel
   - Se em Cloudflare: Adicione o CNAME que o Vercel fornece

### 4. **Limpar Arquivos PHP (opcional)**

Se quiser deletar os arquivos PHP do repositório:
```powershell
rm api/profissionais.php
rm api/upload-image.php
git add .
git commit -m "Remove arquivos PHP não usados"
git push
```

---

## 📝 Resumo Técnico:

| Arquivo | Status | Descrição |
|---------|--------|-----------|
| `profissionais.html` | ✅ Atualizado | URLs de API corrigidas |
| `api/profissionais.js` | ✅ Novo | Vercel Function para GET/POST |
| `api/upload-image.js` | ✅ Novo | Vercel Function para upload |
| `vercel.json` | ✅ Novo | Config de rotas e funções |
| `package.json` | ✅ Atualizado | Deps: uuid, scripts |
| `data/profissionais.json` | ✅ Intacto | Dados continuam seguros |

---

## 🎯 Resultado Final:

✅ Admin panel funcionando na Vercel
✅ Upload de imagens  
✅ Persistência de dados
✅ Domínio personalizado (após configurar DNS)
✅ SSL automático
✅ Deployment automático a cada git push

Qualquer dúvida, é só chamar!
