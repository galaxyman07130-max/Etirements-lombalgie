// =======================
// LOMBAIREFLOW - SCRIPT.JS (AMÉLIORÉ)
// =======================

const articles = [
  {
    id: 1,
    title: "5 étirements essentiels pour soulager les lombaires",
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80",
    content: `🔥 1. Étirement du psoas (très important)

👉 Comment faire :
- Mets-toi en position de fente (un genou au sol)
- Avance doucement le bassin vers l’avant
- Garde le dos droit
- Respire lentement

⏱ 30 secondes par côté

---

🔥 2. Genoux vers la poitrine

👉 Comment faire :
- Allonge-toi sur le dos
- Ramène tes deux genoux vers la poitrine
- Enlace tes jambes avec les bras
- Relâche complètement le bas du dos

⏱ 40 secondes

---

🔥 3. Chat-vache (mobilité colonne)

👉 Comment faire :
- À quatre pattes
- Inspire → creuse le dos
- Expire → arrondis le dos
- Mouvement lent et fluide

⏱ 1 à 2 minutes

---

🔥 4. Rotation lombaire

👉 Comment faire :
- Allongé sur le dos
- Genoux pliés
- Laisse tomber les genoux à droite puis à gauche
- Mouvement doux, sans forcer

⏱ 1 minute

---

🔥 5. Posture de l’enfant

👉 Comment faire :
- Assieds-toi sur les talons
- Étire les bras devant toi
- Pose le front au sol
- Respire profondément

⏱ 1 à 2 minutes

⚠️ Important :
Ne force jamais dans la douleur.`
  },

  {
    id: 2,
    title: "Pourquoi les lombaires se bloquent ?",
    image: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1200&q=80",
    content: `Les lombaires se bloquent souvent à cause de :

📌 1. Position assise prolongée
→ Le bas du dos devient raide

📌 2. Manque de mouvement des hanches
→ Le dos compense et se fatigue

📌 3. Faiblesse musculaire profonde
→ Manque de soutien naturel

📌 4. Stress
→ Tensions musculaires inconscientes

💡 Solution :
Bouger tous les jours + étirements doux + respiration`
  },

  {
    id: 3,
    title: "Routine quotidienne de 10 minutes",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    content: `🕒 MATIN (3 min)
- Étirement léger du dos
- Mobilité douce

🕒 MIDI (3 min)
- Étirement psoas
- Déverrouillage des hanches

🕒 SOIR (4 min)
- Genoux poitrine
- Respiration lente
- Relaxation complète

💡 Objectif :
La régularité est plus importante que l’intensité.`
  },

  {
    id: 4,
    title: "Erreurs à éviter",
    image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1200&q=80",
    content: `❌ Erreurs fréquentes :

- Forcer dans la douleur
- Faire les mouvements trop vite
- Rester assis trop longtemps
- Négliger la respiration

✔️ À faire :
- Mouvement lent
- Respiration profonde
- Progressivité`
  }
];

// =======================
// STYLE AMÉLIORÉ (LECTURE + POLICE)
// =======================
const style = document.createElement("style");
style.innerHTML = `
body {
  margin: 0;
  font-family: 'Arial', 'Helvetica', sans-serif;
  background: linear-gradient(to bottom, #f8fafc, #e0f2fe);
  color: #1f2937;
  line-height: 1.6;
}

/* Améliore la lisibilité du texte des articles */
.article {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 16px;
  line-height: 1.8;
}

header {
  background: white;
  padding: 15px 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
}

.brand {
  font-size: 22px;
  font-weight: bold;
  color: #2563eb;
}

.hero {
  max-width: 1100px;
  margin: 20px auto;
  background: white;
  border-radius: 15px;
  display: flex;
  gap: 20px;
  padding: 20px;
  align-items: center;
}

.hero img {
  width: 250px;
  border-radius: 12px;
}

.container {
  max-width: 1100px;
  margin: 20px auto;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
}

.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  margin-bottom: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  transition: 0.2s;
}

.card:hover {
  transform: translateY(-3px);
}

.card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.card h3 {
  padding: 10px;
  font-size: 14px;
}

.article {
  background: white;
  padding: 25px;
  border-radius: 12px;
  min-height: 400px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.article img {
  width: 100%;
  border-radius: 12px;
  margin-bottom: 15px;
}

button {
  margin-top: 15px;
  padding: 10px 15px;
  border: none;
  background: #2563eb;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}

pre {
  white-space: pre-wrap;
  line-height: 1.8;
}

footer {
  text-align: center;
  padding: 20px;
  font-size: 12px;
  color: gray;
}
`;
document.head.appendChild(style);