❌ PROBLEM SECTION
Title:

Prediction markets are structurally broken.

Copy:

Most prediction markets fail for the same reason:

Liquidity is not native. It is subsidized.

Creators have no capital at risk.
Users have no pricing power.
Markets collapse without incentives.

The result:

shallow liquidity
manipulated pricing
dead markets after launch
no creator alignment
no scalable market formation

Prediction markets are not a liquidity problem.
They are a coordination problem.

⚡ TRANSITION LINE

We fix market formation at the protocol level.

✅ SOLUTION SECTION
Title:

Creator-Funded Liquidity Markets

Copy:

Bitredict introduces a new primitive:

Markets are not created. They are funded.

Creators launch outcome markets with real capital at stake.
Liquidity is dynamically expanded by LPs and participants.
Users trade conviction against real risk-backed pools.

Core mechanism:
Creators define market structure and odds
Creators stake capital to open liquidity
LPs expand market depth
Users trade outcomes in AMM-style pools
Settlement is fully onchain
Outcome:

Markets that are:

self-funded
continuously liquid
creator-aligned
composable
scalable without subsidies
🧠 ONE-LINER (çok önemli)

We turn prediction markets into capitalized liquidity systems.

HERO “typing effect” nasıl yapılır?

Senin istediğin şey:

yazıyor
siliyor
yeni cümle geliyor

Bu genelde typewriter + loop animation

✅ Basit React örnek
import { useEffect, useState } from "react";

const texts = [
  "Trade outcomes, not opinions.",
  "Creators fund market liquidity.",
  "Prediction becomes a market primitive."
];

export default function HeroTyping() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];

    if (!deleting && subIndex === current.length) {
      setTimeout(() => setDeleting(true), 1200);
      return;
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) =>
        deleting ? prev - 1 : prev + 1
      );
    }, deleting ? 40 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  return (
    <h2 className="typing">
      {texts[index].substring(0, subIndex)}
      <span className="cursor">|</span>
    </h2>
  );
}
🎨 CSS
.typing {
  font-size: 28px;
  font-weight: 500;
  color: white;
}

.cursor {
  display: inline-block;
  animation: blink 1s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
3) 🧠 Scroll yerine “stacked layer reveal” (çok önemli UX upgrade)

Senin dediğin şey aslında:

“normal scroll yok, section’lar üst üste bindikçe değişiyor”

Bu modern crypto / AI landing’lerde kullanılıyor.

🎯 Konsept:

Scroll yapınca:

sayfa aşağı gitmez
bir sonraki section fade + translate + scale ile üstüne gelir
🧱 Layout mantığı:
Section 1 (Hero) → fixed
Section 2 → slides over
Section 3 → slides over
Section 4 → slides over
✅ Basit CSS + React yaklaşımı
.section {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;

  transition: all 0.8s ease;
}

.hidden {
  opacity: 0;
  transform: translateY(80px) scale(0.98);
  pointer-events: none;
}

.active {
  opacity: 1;
  transform: translateY(0) scale(1);
}
JS scroll logic:
useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;
    const height = window.innerHeight;

    setActiveSection(Math.floor(scrollY / height));
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);