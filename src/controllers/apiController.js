import { getRecommendation } from "../utils/helpers.js";
import fs from "fs";
import path from "path";

const dataPath = path.resolve("data/data.json");

export const showForm = (req, res) => {
    res.send(`
        <h2>📝 RPG Class Form (8-Bit)</h2>
        <form action="/api/recommend" method="POST">
            <label>Nama:</label><br>
            <input name="name" required /><br><br>

            <label>Playstyle (aggressive/defensive/magic/ranged):</label><br>
            <input name="playstyle" required /><br><br>

            <label>Weapon favorit:</label><br>
            <input name="weapon" required /><br><br>

            <label>Agresivitas (1-10):</label><br>
            <input type="number" name="aggressiveness" required /><br><br>

            <button type="submit">Submit</button>
        </form>
    `);
};

export const processRecommendation = (req, res) => {
    const { name, playstyle, weapon, aggressiveness } = req.body;

    const recommendedClass = getRecommendation(playstyle, weapon, aggressiveness);

    const data = JSON.parse(fs.readFileSync(dataPath));
    data.push({ name, playstyle, weapon, aggressiveness, recommendedClass });
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    res.json({
        message: "Rekomendasi berhasil diproses!",
        player: name,
        recommendedClass
    });
};
