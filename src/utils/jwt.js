const jwt = require("jsonwebtoken");

const generateToken = (user) => {
    return jwt.sign(
        {
            userId: user.id,
            role: user.role,
            organization_id: user.organization_id,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

module.exports = { generateToken };