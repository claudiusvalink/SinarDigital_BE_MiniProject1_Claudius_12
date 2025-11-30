export const getRecommendation = (playstyle, weapon, aggressiveness) => {

    const score = Number(aggressiveness);

    if (playstyle === "aggressive" && score > 7) return "🔥 Berserker";
    if (playstyle === "aggressive" && weapon.includes("sword")) return "⚔️ Warrior";
    if (playstyle === "defensive") return "🛡️ Paladin";
    if (playstyle === "magic") return "✨ Mage";
    if (playstyle === "ranged" && weapon.includes("bow")) return "🏹 Archer";
    if (playstyle === "ranged") return "🎯 Ranger";

    return "🐾 Adventurer";
};
