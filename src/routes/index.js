import express from "express";
import apiRoutes from "./apiRoutes.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.send(`
        <h1>🎮 RPG CLASS RECOMMENDER (8-BIT)</h1>
        <p>Gunakan <a href="/api/form">/api/form</a> untuk mengisi rekomendasi.</p>
        <p>Gunakan POST ke /api/recommend untuk memproses data.</p>
    `);
});

router.use("/api", apiRoutes);

export default router;
