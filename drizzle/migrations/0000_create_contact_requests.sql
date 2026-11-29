CREATE TABLE public.contact_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 6 AND 30),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
 request_type text NOT NULL CHECK (request_type IN ('Une formation', 'Mon entreprise', 'Une question')),
 availability text NOT NULL DEFAULT '' CHECK (char_length(availability) <= 200),
 message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000)
);
GRANT ALL ON public.contact_requests TO service_role;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.contact_requests IS 'Private contact intake. Public submissions enter only through the validated server function. No direct visitor access.';