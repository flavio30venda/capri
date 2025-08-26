# Estrutura proposta para páginas separadas por modelo

Para melhorar SEO e conversão, vamos criar uma **landing page individual para cada modelo** (Onix 2026, Onix Plus 2026, Tracker 2026, Spin 2025, S10 2025 e Montana 2025). Cada página terá:

- **Título e descrição específicos**
- **Imagem destaque** (substituir placeholder por foto oficial)
- **Versões disponíveis** em tags
- **Botão WhatsApp** com mensagem personalizada do modelo
- **Seção de oferta rápida**
- **Formulário/CTA de contato**

---

## 📁 Estrutura de arquivos
```
/
 ├── index.html          (Página principal)
 ├── onix-2026.html
 ├── onixplus-2026.html
 ├── tracker-2026.html
 ├── spin-2025.html
 ├── s10-2025.html
 ├── montana-2025.html
 └── assets/
      └── (imagens oficiais substituindo placeholders)
```

---

## 📝 Exemplo de template (onix-2026.html)
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Chevrolet Onix 2026 – Vendas Diretas</title>
  <meta name="description" content="Todas as versões do Chevrolet Onix 2026 com condições especiais para CNPJ, PCD, Produtor Rural, Táxi, Autoescola e PF. WhatsApp (64) 99601-6800." />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css">
</head>
<body class="bg-white text-gray-900">
  <header class="max-w-5xl mx-auto px-4 py-12">
    <h1 class="text-3xl md:text-5xl font-extrabold">Chevrolet Onix 2026</h1>
    <p class="mt-4 text-gray-600">Disponível em todas as versões – aproveite benefícios de Vendas Diretas para CNPJ, PCD, Produtor Rural, Táxi, Autoescola e Pessoa Física.</p>
    <img src="assets/onix-2026.jpg" alt="Chevrolet Onix 2026" class="rounded-2xl shadow mt-6" />
    <div class="mt-6 flex gap-3">
      <a href="https://wa.me/5564996016800?text=Tenho%20interesse%20no%20Onix%202026." target="_blank" class="px-6 py-3 bg-black text-white rounded-xl font-semibold">Pedir Proposta</a>
      <a href="index.html" class="px-6 py-3 border rounded-xl font-semibold">Voltar</a>
    </div>
  </header>

  <section class="max-w-5xl mx-auto px-4 py-12">
    <h2 class="text-2xl font-bold mb-4">Versões disponíveis</h2>
    <div class="flex flex-wrap gap-2">
      <span class="border rounded-full px-3 py-1 text-sm">LT 1.0 MT</span>
      <span class="border rounded-full px-3 py-1 text-sm">LT 1.0 Turbo AT</span>
      <span class="border rounded-full px-3 py-1 text-sm">LTZ 1.0 Turbo AT</span>
      <span class="border rounded-full px-3 py-1 text-sm">RS 1.0 Turbo AT</span>
      <span class="border rounded-full px-3 py-1 text-sm">Premier 1.0 Turbo AT</span>
    </div>
  </section>

  <section class="max-w-5xl mx-auto px-4 py-12">
    <h2 class="text-2xl font-bold mb-4">Oferta especial</h2>
    <div class="border rounded-2xl p-6">
      <p class="text-gray-600">A partir de*</p>
      <p class="text-3xl font-extrabold">R$ 0.000</p>
      <p class="text-xs text-gray-500">*Consulte condições de Vendas Diretas</p>
      <a href="https://wa.me/5564996016800?text=Quero%20a%20oferta%20do%20Onix%202026." target="_blank" class="mt-4 inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl">Falar no WhatsApp</a>
    </div>
  </section>

  <footer class="border-t mt-12 py-6 text-center text-sm text-gray-500">
    Vendas Diretas Chevrolet · WhatsApp (64) 99601-6800 · Caldas Novas – GO
  </footer>
</body>
</html>
```

---

## 🔎 README.md para GitHub
```markdown
# 🚗 Vendas Diretas Chevrolet – Site Oficial de Ofertas

Landing pages otimizadas para **vendas diretas Chevrolet** (Onix, Onix Plus, Tracker, Spin, S10, Montana).

## 📌 Modelos disponíveis
- [Onix 2026](onix-2026.html)
- [Onix Plus 2026](onixplus-2026.html)
- [Tracker 2026](tracker-2026.html)
- [Spin 2025](spin-2025.html)
- [S10 2025](s10-2025.html)
- [Montana 2025](montana-2025.html)

## 📣 Público-alvo
- CNPJ / Frotista
- PCD
- Produtor Rural
- Táxi
- Autoescola
- Pessoa Física

## 📞 Contato
👉 WhatsApp: [(64) 99601-6800](https://wa.me/5564996016800)  
📍 Caldas Novas – GO

---

> ⚠️ **Imagens meramente ilustrativas. Use fotos oficiais da Chevrolet Brasil.**
```

---

quer que eu já gere os **6 arquivos HTML prontos** (um para cada modelo) com esse template adaptado?
