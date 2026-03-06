const TONE_MAP = {
  doux: "doux, bienveillant et encourageant",
  energique: "énergique, percutant et dynamique",
  philosophique: "sage, profond et philosophique",
  pragmatique: "concret, direct et pragmatique",
};

export async function generatePersonalContent(profile) {
  const { name, situation, reason, challenge, tone, quoteStyle, gender } = profile;
  const reasons = Array.isArray(reason) ? reason.join(", ") : (reason || "");
  const styles = Array.isArray(quoteStyle) ? quoteStyle.join(", ") : (quoteStyle || "");
  const toneDesc = TONE_MAP[tone] || "motivant";

  const prompt = `Tu es un expert en développement personnel. Génère du contenu personnalisé pour ${name || "cette personne"} (${gender === "homme" ? "un homme" : gender === "femme" ? "une femme" : "cette personne"}).

Situation: ${situation || "non précisée"}
Objectifs: ${reasons || "motivation générale"}
Défi principal: ${challenge || "non précisé"}
Ton souhaité: ${toneDesc}
Style de citations préféré: ${styles}

Réponds UNIQUEMENT avec un objet JSON valide (sans markdown, sans backticks) avec cette structure:
{
  "citations": [{"t": "citation exacte ici", "a": "Nom de l'auteur"}, ...],
  "affirmations": ["affirmation en je...", ...]
}

RÈGLES:
- 20 citations RÉELLES de personnes connues (philosophes, leaders, écrivains, sportifs...) avec le VRAI auteur
- Citations en français, en lien avec la situation et les objectifs de la personne
- Adapte au style demandé (courtes, spirituelles, directes, etc.)
- 15 affirmations positives en "je" personnalisées, liées aux défis et objectifs`;

  try {
    // Try Anthropic API
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1200,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    
    const data = await res.json();
    const text = (data.content || [])
      .map(b => b.text || "")
      .join("")
      .replace(/```json|```/g, "")
      .trim();
    
    return JSON.parse(text);
  } catch (e) {
    console.warn("AI generation failed:", e);
    return null;
  }
}
