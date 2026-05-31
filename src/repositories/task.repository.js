const pool = require("../config/db");

const create = async (data) => {
    const result = await pool.query(
        `INSERT INTO tasks (
            organization_id,
            project_id,
            title,
            description,
            priority,
            due_date,
            assignee_id,
            created_by
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *`,
        [
            data.organization_id,
            data.project_id,
            data.title,
            data.description,
            data.priority,
            data.due_date,
            data.assignee_id,
            data.created_by,
        ]
    );

    return result.rows[0];
};

const findAll = async (orgId, query) => {
    
    const { status, priority, assignee_id, limit = 10, page = 1 } = query;

    const offset = (page - 1) * limit;

    const result = await pool.query(
        `SELECT * FROM tasks
         WHERE organization_id = $1
         AND ($2::text IS NULL OR status = $2)
         AND ($3::text IS NULL OR priority = $3)
         AND ($4::uuid IS NULL OR assignee_id = $4)
         ORDER BY created_at DESC
         LIMIT $5 OFFSET $6`,
        [orgId, status, priority, assignee_id, limit, offset]
    );

    return result.rows;
};

const findById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM tasks WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

const updateStatus = async (id, status) => {
    const result = await pool.query(
        `UPDATE tasks
         SET status = $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING *`,
        [status, id]
    );

    return result.rows[0];
};

module.exports = { create, findAll, findById, updateStatus };