CREATE TABLE sessions (
  id SERIAL PRIMARY KEY,        -- session ID (or UUID)
  session_token TEXT NOT NULL,  -- token stored in cookie
  user_id UUID REFERENCES users(id), -- links to the user
  expires TIMESTAMP NOT NULL,   -- session expiration
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
