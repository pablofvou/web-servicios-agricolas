/*
# Create press_accreditations and contact_messages tables

1. New Tables
- `press_accreditations`: press accreditation requests from the landing page form.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — journalist name
  - `media_outlet` (text, not null) — media organization
  - `scope` (text, not null) — one of: especializada | autonomica | nacional | freelance
  - `email` (text, not null)
  - `phone` (text, not null)
  - `coverage_saturday` (boolean, not null, default false)
  - `coverage_sunday` (boolean, not null, default false)
  - `created_at` (timestamptz, default now())
- `contact_messages`: general contact form submissions.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null)
  - `email` (text, not null)
  - `inquiry_type` (text, not null) — one of: deportista | club | prensa | publico
  - `message` (text, not null)
  - `created_at` (timestamptz, default now())

2. Security
- RLS enabled on both tables.
- No SELECT/UPDATE/DELETE policies: the public can only INSERT (their own submission).
  Reading submissions is done by the club (via the Supabase dashboard / service role), never through the public site.
- Grants: INSERT-only to anon and authenticated on both tables (anonymous visitors fill these forms; there is no sign-in in this app).

3. Notes
- Single-tenant public forms app: no user_id, no auth.uid() usage.
- INSERT-only is a deliberate deny-by-default choice: form spam cannot be read back or modified through the public Data API.
*/

CREATE TABLE IF NOT EXISTS press_accreditations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  media_outlet text NOT NULL,
  scope text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  coverage_saturday boolean NOT NULL DEFAULT false,
  coverage_sunday boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  inquiry_type text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE press_accreditations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, media_outlet, scope, email, phone, coverage_saturday, coverage_sunday)
  ON press_accreditations TO anon, authenticated;
GRANT INSERT (name, email, inquiry_type, message)
  ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "press_insert" ON press_accreditations;
CREATE POLICY "press_insert"
ON press_accreditations FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "contact_insert" ON contact_messages;
CREATE POLICY "contact_insert"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
