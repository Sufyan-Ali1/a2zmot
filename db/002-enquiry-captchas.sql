BEGIN;
CREATE TABLE IF NOT EXISTS enquiry_captchas (
  id uuid PRIMARY KEY,
  answer integer NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS enquiry_captchas_expiry_idx ON enquiry_captchas (expires_at);
COMMIT;
