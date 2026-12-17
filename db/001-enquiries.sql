BEGIN;

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY,
  type text NOT NULL CHECK (type IN ('contact', 'fleet')),
  source text NOT NULL CHECK (source IN ('api', 'website')),
  full_name varchar(150) NOT NULL,
  phone varchar(40) NOT NULL,
  email varchar(254) NOT NULL,
  message text NOT NULL,
  details jsonb NOT NULL,
  status text NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'IN_PROGRESS', 'CLOSED')),
  created_at timestamptz NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_type_status_idx ON enquiries (type, status);

CREATE TABLE IF NOT EXISTS enquiry_rate_limits (
  key text PRIMARY KEY,
  attempts integer NOT NULL,
  reset_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS enquiry_rate_limits_reset_idx ON enquiry_rate_limits (reset_at);

COMMIT;
