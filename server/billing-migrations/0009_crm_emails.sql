CREATE TABLE IF NOT EXISTS crm_email_logs (
 id TEXT PRIMARY KEY,
 admin_id TEXT NOT NULL,
 recipient_email TEXT NOT NULL,
 recipient_name TEXT NOT NULL DEFAULT '',
 segment TEXT NOT NULL DEFAULT 'single',
 template_key TEXT NOT NULL DEFAULT 'custom',
 subject TEXT NOT NULL,
 title TEXT NOT NULL,
 status TEXT NOT NULL CHECK(status IN ('sent','failed')),
 message_id TEXT,
 error_text TEXT,
 created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS crm_email_logs_created ON crm_email_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS crm_email_logs_recipient ON crm_email_logs(recipient_email,created_at DESC);
