const pool = require("../config/db");

const create = async (data) => {
    const result = await pool.query(
        `INSERT INTO projects (organization_id, name, description, created_by)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [data.organization_id, data.name, data.description, data.created_by]
    );

    return result.rows[0];
};

const findByOrg = async (orgId) => {
    const result = await pool.query(
        `SELECT * FROM projects WHERE organization_id = $1`,
        [orgId]
    );

    return result.rows;
};

module.exports = { create, findByOrg };