# Especificação Técnica — Expansão v2 da Loja KORITA (PDF de 17 Páginas)

## 1. Visão Geral e Objetivo
Atualização completa da loja **KORITA** com base no novo protótipo de 17 páginas (`Cópia de Cópia de SITE RASCUNHO (1).pdf`), expandindo navegação, banners oficiais de todas as 7 estéticas, páginas dedicadas de **Acessórios** e **Roupas**, nova PDP do **Cordão Korita** e catálogo ampliado para 55 produtos.

## 2. Arquitetura e Componentes Alterados
- `assets/images/`: +51 novos ativos extraídos via PyMuPDF com preservação de transparência (`smask`), cobrindo o 3º banner do Hero (`banner-lolita-hero.png`), 6 novos banners de detalhe de estilos, 3 fotos da PDP do Cordão Korita, 10 acessórios e 31 novas peças de vestuário/calçados.
- `index.html` & `css/styles.css`:
  - Navegação atualizada para `HOME | ESTILOS | NOVIDADES | OFERTAS | ACESSÓRIOS | ROUPAS` e ícones de ação em roxo escuro (`--korita-purple`).
  - Nova seção estilizada `.roupas-purple-page` (fundo `#3F0071` idêntico à página 17).
- `js/data.js`:
  - `HERO_SLIDES`: 3 slides (`Streetwear`, `Y2K`, `Lolita Fashion`).
  - `STYLES`: todas as 7 estéticas (`Fairy Grunge`, `Frutiger Aero`, `Decora Kei`, `Lolita Fashion`, `JuminoCore`, `Streetwear`, `Y2K`) com banners, descrições e 3 peças essenciais oficiais.
  - `CLOTHING_CATEGORIES` e `PRODUCTS`: 55 produtos categorizados (`saias`, `calcas`, `shorts`, `camisas`, `vestidos`, `sapatos`, `casacos`, `acessorios`), com fábrica `makeProduct()` para defaults consistentes (tamanhos de roupas `XS–XL`, calçados `35–40`, acessórios tamanho único `[]`).
- `js/app.js` & `js/store.js`:
  - Novas rotas `#acessorios` (`renderAcessorios`) e `#roupas` (`renderRoupas` com filtros por categoria e ordenação).
  - PDP adaptativa: oculta seletor de tamanhos automaticamente para itens de tamanho único (ex.: **Cordão Korita**) e grava `'Único'` no carrinho.

## 3. Fluxo de Execução
1. Usuário navega pelas 6 seções principais no header ou pelos 3 slides do Hero.
2. Em `#acessorios`, visualiza o destaque lilás "Estilize seus looks" e todos os acessórios; clicar em **Cordão Korita** abre a PDP com 3 fotos e troca de cor entre Prata e Esmaltado.
3. Em `#roupas`, visualiza todas as subcategorias agrupadas em fundo roxo escuro, podendo filtrar por tipo de peça ou ordenar por preço/desconto.

## 4. O Porquê das Decisões
- **Função `makeProduct()` em `js/data.js`:** Evita duplicação de metadados em 55 itens e garante consistência automática de grades de tamanho por categoria (roupas vs calçados vs acessórios).
- **Empacotamento ZIP via Python (`zipfile`):** Mantém caminhos POSIX (`/`) compatíveis com Netlify/Linux e valida 100% das referências de imagem antes de gerar o artefato final.

## 5. Pontos de Atenção e Evoluções Futuras
- Com 85+ imagens no pacote, considerar otimização automática para WebP/AVIF em pipeline de build futuro para reduzir o peso total do deploy.
