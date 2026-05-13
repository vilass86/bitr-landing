Aşağıda sana **bitredict benzeri ürün için yeniden konumlandırılmış (repositioned) landing page** veriyorum. Bu sadece “metin” değil; aynı zamanda **tasarım + layout + UX + CSS yönlendirmesi** içeriyor. Hedef: ürünü *betting app* algısından çıkarıp **“onchain liquidity protocol”** seviyesine taşımak.

---

# 🧠 POSITIONING (önce netleştirme)

## Yeni kategori:

> **Creator-Funded Event Liquidity Protocol**

Alt açıklama:

> Users trade outcomes in decentralized, creator-backed liquidity pools.

---

# 🧱 LANDING PAGE FULL REWRITE

---

# 1. HERO SECTION (Above the fold)

## 🟣 Başlık

**Trade the Future of Events. Powered by Creator Liquidity.**

## 🟡 Alt başlık

Creators launch outcome markets.
Users trade conviction.
Liquidity is funded onchain.

## 🔵 CTA

* Primary: **Start Trading**
* Secondary: **Launch a Market**

---

## 🎨 DESIGN NOTES

### Layout:

* Full-screen (100vh)
* Split layout (left text, right animated visualization)

### Right side:

* “flow animation”:
  Creator → Stake → Pool → Traders → Settlement

### Background:

* dark gradient (deep navy → black)
* subtle grid + glow lines

---

## 🎨 CSS (hero vibe)

```css
body {
  background: radial-gradient(circle at top, #0b0f1a, #000);
  color: white;
  font-family: Inter, sans-serif;
}

.hero {
  display: flex;
  height: 100vh;
  align-items: center;
  justify-content: space-between;
  padding: 0 8%;
}

h1 {
  font-size: 56px;
  font-weight: 700;
  line-height: 1.1;
}

.subtitle {
  font-size: 18px;
  opacity: 0.7;
  margin-top: 16px;
}

.cta-primary {
  background: linear-gradient(90deg, #6d5efc, #8a7dff);
  padding: 14px 22px;
  border-radius: 12px;
  color: white;
}
```

---

# 2. PROBLEM SECTION

## Başlık:

**Prediction markets are broken. Liquidity is the bottleneck.**

## İçerik:

* No consistent liquidity
* No creator incentives
* Weak market depth
* Centralized pricing or subsidized pools

---

## DESIGN

* 4 card grid
* each card has icon + short pain point

---

## CSS

```css
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 40px;
}

.card {
  background: rgba(255,255,255,0.04);
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.08);
}
```

---

# 3. SOLUTION SECTION (CORE VALUE)

## Başlık:

**A Liquidity Layer for Event Outcomes**

## Açıklama:

Bitredict enables creators to launch markets with their own capital at risk. Users trade outcomes in decentralized pools with dynamic pricing.

---

## 3 CORE BLOCKS

### 1. Create Markets

Creators define:

* event
* odds
* stake
* pool size

---

### 2. Trade Outcomes

Users take positions backed by AMM liquidity.

---

### 3. Scale Liquidity

LPs + creator stakes expand markets dynamically.

---

## DESIGN

* vertical timeline or step flow
* animated arrows

---

# 4. HOW IT WORKS (VISUAL FLOW)

## Title:

**From Idea to Tradable Market in Seconds**

### Flow:

```
Creator Stakes → Market Created → Liquidity Added → Users Trade → Outcome Settled → Payout Distributed
```

---

## DESIGN

* horizontal scroll animation
* glowing nodes

---

# 5. EXAMPLE MARKET SECTION

## Title:

**Example Market**

### Card:

> “Will X reach Y milestone by date Z?”

* Creator stake: 5 SOL
* Pool size: 120 SOL
* Current odds: 62% / 38%
* Traders: 430 users

---

## DESIGN

* trading terminal UI style
* green/red odds bars
* live updating feel

---

# 6. ECONOMICS SECTION

## Title:

**Aligned Incentives Across the Network**

### Split:

* Creators earn from market creation + volume
* LPs earn yield from liquidity provisioning
* Protocol earns fee per trade
* Users trade conviction, not speculation

---

## DESIGN

* pie chart or flow diagram
* neon highlights

---

# 7. METRICS SECTION (çok önemli)

## Title:

**Network Activity**

* Total Volume: $X
* Active Markets: X
* Daily Traders: X wallets
* Creator Retention: X%
* Avg Market Lifespan: X days

---

## DESIGN

* big numbers grid
* glassmorphism cards

---

# 8. TRUST / INFRA SECTION

## Title:

**Built Fully Onchain**

* Solana + EVM deployment
* Non-custodial
* Transparent settlement
* Smart contract based execution

---

## DESIGN

* dark technical panel
* code snippets style

---

# 9. CTA SECTION (FINAL)

## Title:

**Start Building Markets Instead of Betting on Them**

Buttons:

* Launch Market
* Explore Live Markets

---

## DESIGN

* full width gradient section
* animated background particles

---

# 🎨 GLOBAL DESIGN SYSTEM

## Colors:

* Background: #05070d
* Card: rgba(255,255,255,0.04)
* Accent: #6d5efc / #8a7dff
* Success: #00ffb2
* Danger: #ff4d6d

---

## Typography:

* Inter / Satoshi
* H1: 52–64px
* H2: 28–36px
* Body: 14–16px

---

## UI STYLE:

* glassmorphism (light)
* neon accent edges
* trading terminal aesthetic (NOT casino)
* grid-based layout
* lots of spacing (premium feel)

---

## Animations:

* slow hover glow
* micro-interactions
* liquidity flow animation (core visual asset)

---

