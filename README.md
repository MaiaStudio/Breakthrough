# Breakthrough Design Group — Home Redesign

Redesign da home da **Breakthrough Design Group** (`breakthroughdesign.com`), construído com a identidade visual oficial da marca (logo SVG, paleta `#FF8B77` / `#F9F8F3` / `#E5DBC7` / `#151314`, tipografia `Sora`, `Caveat` e `IBM Plex Mono`), copy completa de `breakthrough-home-copy.md` e todos os assets oficiais baixados localmente em `public/`.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + CSS custom properties (`--bt-primary`, `--bt-cream`, `--bt-sand`, `--bt-charcoal`)
- **GSAP 3 + ScrollTrigger** & **Lenis Smooth Scroll**
- **Tipografia:** `Sora`, `Caveat` e `IBM Plex Mono` (`next/font/google`)

## Seções & Interações da Home

1. **Adaptive Header (`BreakthroughHeader`)**: Logo SVG oficial da Breakthrough com troca automática de cor entre seções escuras e claras, menu inline no topo que se transforma no botão circular flutuante ao rolar (abrindo drawer full-screen com telefone `(315) 233-9283` e agendamento), e ocultação automática do logo fixo ao entrar no rodapé.
2. **Hero (`HeroSection`)**: Retrato editorial em fundo escuro com zoom suave no scroll, pill flutuante `"We're hiring: Web Developer / Designer →"`, marquee tipográfico contínuo `"Building digital growth platforms —"` com termos rotativos (`websites`, `ecommerce`, `lead engines`, `brands`), CTA `"Book your free discovery call"` e assinatura manuscrita `"We make breakthroughs"`.
3. **Client Logo Marquee (`ClientLogoMarquee`)**: Faixa infinita com todos os 20 logos reais de clientes da Breakthrough + diretório expansível `"See all our clients"`.
4. **About Intro (`AboutIntroSection`)**: Headline com revelação blur-to-sharp sincronizada ao scroll, thumbnail em pílula inline, micro-estatísticas reais (`450+ projects delivered · 9M+ users last year · 4:1 average first-year ROI`) e botão `"Meet the team"` com avatares reais da equipe.
5. **Showcase Collage (`ShowcaseCollageSection`)**: 2 fileiras de 3 mockups reais com parallax horizontal em direções opostas e foco suave no hover.
6. **Our Cases (`CasesSection`)**: Palco escuro curvo com anotação manuscrita `"Measured in ROI"`, deck interativo com 6 cases reais da Breakthrough (Pharma 503A/503B Portal, Euclid Vision Group, Westfall Law, Century, Citrus TV e FrancisCorps) e métricas de ROI.
7. **Our Approach + Service Pillars (`ApproachServicesSection`)**: 3 cards inclinados com empilhamento sticky no scroll para os pilares **Discover** (Coral `#FF8B77`), **Build** (Sand `#E5DBC7` com preview do portal) e **Grow** (Charcoal `#151314` com gráfico de KPIs).
8. **Testimonials (`TestimonialsSection`)**: Card CTA escuro + slider vertical coral com o depoimento completo de AJ LaPoint (Director, FrancisCorps) e 2 cards de resultados verificados.
9. **Breakthrough Insights (`InsightsSection`)**: Trilho horizontal navegável de 7 cards com grade pontilhada reunindo os 3 artigos reais de Insights, vaga aberta e ações comunitárias.
10. **Closing CTA & Footer (`ClosingFooterSection`) + Modal (`DiscoveryCallModal`)**: Retrato inline com `"It's time for a Breakthrough."`, newsletter interativa, faixa `"As featured in"` com os 6 logos oficiais de mídia e modal funcional para agendar a discovery call.

## Como Executar

```bash
cd Breakthrough
npm install
npm run dev
```
