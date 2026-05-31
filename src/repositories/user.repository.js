const pool = require("../config/db");

const findByEmail = async (email) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );
    return result.rows[0];
};

const create = async (data) => {
    const result = await pool.query(
        `INSERT INTO users (
            organization_id,
            full_name,
            email,
            password_hash,
            role
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, full_name, email, role`,
        [
            data.organization_id,
            data.full_name,
            data.email,
            data.password_hash,
            data.role,
        ]
    );

    return result.rows[0];
};

const findByOrg = async (orgId) => {
    const result = await pool.query(
        `SELECT id, full_name, email, role, is_active
         FROM users
         WHERE organization_id = $1`,
        [orgId]
    );

    return result.rows;
};

const findById = async (id, orgId) => {
    const result = await pool.query(
        `SELECT id, full_name, email, role, is_active
         FROM users
         WHERE id = $1 AND organization_id = $2`,
        [id, orgId]
    );

    return result.rows[0];
};

const update = async (id, data) => {
    const result = await pool.query(
        `UPDATE users
         SET full_name = COALESCE($1, full_name),
             role = COALESCE($2, role),
             is_active = COALESCE($3, is_active),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING id, full_name, email, role, is_active`,
        [data.full_name, data.role, data.is_active, id]
    );

    return result.rows[0];
};

module.exports = {
    findByEmail,
    create,
    findByOrg,
    findById,
    update,
};