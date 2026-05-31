-- Main Tables

-- 1. organizations

-- One company/team workspace.

CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-------------------------------------------------------------------------------------------

-- 2. users

-- Users belong to organization.

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,

    role VARCHAR(20) NOT NULL CHECK (
        role IN ('ADMIN', 'MANAGER', 'MEMBER')
    ),

    is_active BOOLEAN DEFAULT true,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-------------------------------------------------------------------------------------------

-- 3. projects

-- Managers/Admin create projects.

CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

    name VARCHAR(255) NOT NULL,
    description TEXT,

    created_by UUID REFERENCES users(id),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-------------------------------------------------------------------------------------------

-- 4. tasks

-- Most important table.

CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,

    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,

    title VARCHAR(255) NOT NULL,
    description TEXT,

    priority VARCHAR(20) NOT NULL CHECK (
        priority IN ('LOW', 'MEDIUM', 'HIGH')
    ),

    status VARCHAR(30) NOT NULL DEFAULT 'TODO' CHECK (
        status IN (
            'TODO',
            'IN_PROGRESS',
            'IN_REVIEW',
            'DONE',
            'BLOCKED'
        )
    ),

    assignee_id UUID REFERENCES users(id),

    created_by UUID REFERENCES users(id),

    due_date TIMESTAMP,

    completed_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-------------------------------------------------------------------------------------------

-- 5. refresh_tokens

-- For JWT refresh token rotation.

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    token TEXT NOT NULL,

    expires_at TIMESTAMP NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

------------------------------------------------------------------------------------------- 

-- 6. task_activity_logs

-- Very strong SDE-II impression.

CREATE TABLE task_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,

    changed_by UUID REFERENCES users(id),

    old_status VARCHAR(30),
    new_status VARCHAR(30),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-------------------------------------------------------------------------------------------

-- Task indexes

CREATE INDEX idx_tasks_status ON tasks(status);

CREATE INDEX idx_tasks_assignee_id ON tasks(assignee_id);

CREATE INDEX idx_tasks_due_date ON tasks(due_date);

CREATE INDEX idx_tasks_project_id ON tasks(project_id);

CREATE INDEX idx_tasks_org_id ON tasks(organization_id);

-------------------------------------------------------------------------------------------

-- Advanced Composite Index

-- Because filtering + pagination will happen together.

CREATE INDEX idx_tasks_filters
ON tasks(status, priority, assignee_id);