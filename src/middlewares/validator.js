const validateForm = (req, res, next) => {
    const { name, playstyle, weapon, aggressiveness } = req.body;

    if (!name || !playstyle || !weapon || !aggressiveness) {
        return res.status(400).json({ error: "Semua field wajib diisi" });
    }

    next();
};

export default validateForm;
