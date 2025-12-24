-- Enable RLS
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY backend_manage_sessions
ON sessions
FOR ALL
USING (auth.role() = 'service_role')
WITH CHECK (auth.role() = 'service_role');
