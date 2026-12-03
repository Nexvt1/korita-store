# Especificação Técnica — E-commerce KORITA

## 1. Visão Geral e Objetivo
Implementação completa da loja virtual **KORITA** a partir do protótipo visual fornecido em `anajulia.pdf` (7 páginas), convertendo todas as telas estáticas em um e-commerce interativo de vendas com catálogo real, filtros, página de produto (PDP), carrinho lateral persistente, cupons, cálculo de frete, checkout multi-etapas (Cartão, PIX com QR Code e Boleto) e rastreamento de pedidos.

## 2. Arquitetura e Componentes
A aplicação adota arquitetura **SPA (Single-Page Application) em HTML5, CSS3 e ES Modules nativos**, sem dependência de build/Node.js, servida via HTTP estático:

- `index.html`: Shell da aplicação com barra promocional, header fixo (logo, navegação `ESTILOS`, `NOVIDADES`, `OFERTAS`, busca, carrinho e conta), container de views (`#appMain`), Cart Drawer, Modal genérico, Toasts e Footer.
- `css/styles.css`: Design system baseado na identidade visual do PDF (`#3F0071` roxo principal, `#E61E7A` rosa choque, `#B18CD9` lavanda), layout responsivo e componentes de loja/checkout.
- `assets/images/`: 34 ativos extraídos diretamente do PDF via PyMuPDF com preservação de canal alfa (`smask`), além da composição fotográfica da PDP da Regata de Peixinho Dourado (`prod-regata-dupla.png`).
- `js/data.js`: Fonte única de verdade do catálogo (15 produtos, 7 estéticas/estilos, 3 cupons promocionais e 3 modalidades de frete).
- `js/store.js`: Store reativo (padrão Pub/Sub) com persistência automática em `localStorage` (`korita_store_state_v1`), cálculo de subtotal, frete grátis (>= R$ 299), desconto de cupom e desconto de 5% no PIX.
- `js/checkout.js`: Máquina de estados do checkout em 4 etapas (Dados/Endereço com integração ViaCEP + fallback, Entrega, Pagamento com Cartão interativo/PIX SVG/Boleto, Confirmação com geração de pedido e rastreio).
- `js/app.js`: Roteador hash (`#home`, `#estilos`, `#estilo/:slug`, `#novidades`, `#ofertas`, `#produto/:id`, `#busca`, `#checkout`), renderizadores de página, galeria interativa da PDP, gerenciamento do Cart Drawer e modais informativos.

## 3. Fluxo de Execução
1. **Navegação e Descoberta:** O roteador reage a `hashchange`, atualiza o estado ativo do header e renderiza a view correspondente (Home com carrossel Streetwear/Y2K, Estilos, Detalhe do Estilo com peças essenciais, Novidades, Ofertas Mean Girls, Busca filtrável).
2. **Seleção na PDP:** Na página do produto (`#produto/:id`), a seleção de cor sincroniza a galeria quando há variante fotográfica (ex.: Regata de peixinho dourado amarela/azul/rosa). "Adicionar ao carrinho" atualiza o store e abre o Cart Drawer; "Comprar Agora" adiciona o item e direciona diretamente ao `#checkout`.
3. **Carrinho e Cupons:** O Cart Drawer calcula em tempo real a barra de progresso para Frete Grátis (R$ 299), aplica cupons (`QUARTAROSA`, `KORITA10`, `FRETEGRATIS`) e persiste alterações no `localStorage`.
4. **Checkout e Persistência de Pedido:**
   - Etapa 1 valida dados do cliente e consulta CEP via ViaCEP (com fallback offline).
   - Etapa 2 permite escolher PAC, SEDEX ou Korita Express.
   - Etapa 3 processa pagamento via Cartão (preview dinâmico + detecção de bandeira + parcelamento até 12x), PIX (QR Code SVG determinístico + 5% OFF + copia e cola) ou Boleto.
   - Ao confirmar, `store.createOrder()` gera número de pedido (`KRT-XXXXXX`) e código de rastreio (`BR...KR`), salva no histórico da conta e limpa o carrinho.

## 4. O Porquê das Decisões (Justificativas e Trade-offs)
- **ES Modules nativos sem bundler:** O ambiente local não possui Node.js/npm instalado; usar HTML/CSS/JS modular garante execução imediata com `python -m http.server`, zero etapa de build e fácil manutenção.
- **Extração de ativos com `smask` via PyMuPDF:** A extração bruta gerava fundos pretos em PNGs com máscara separada no PDF; recompor RGB + `smask` preservou transparência real em todos os produtos e logos.
- **Hash Routing (`#...`):** Permite navegação completa e recarregamento de qualquer rota em servidores estáticos simples sem precisar de regras de fallback no servidor.
- **Checkout simulado client-side com persistência local:** Entrega experiência realista completa (ViaCEP, máscaras, QR Code PIX, histórico e rastreio) sem exigir backend ou credenciais de gateway.

## 5. Pontos de Atenção e Evoluções Futuras
- Integrar gateway de pagamento real (Stripe, Mercado Pago ou Pagar.me) e backend para controle real de estoque e emissão fiscal.
- Adicionar autenticação real (OAuth/JWT) e banco de dados para sincronização multi-dispositivo de carrinho e pedidos.
- Otimizar imagens para WebP com `srcset` para melhorar LCP em conexões móveis.
