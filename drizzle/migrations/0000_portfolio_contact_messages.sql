CREATE TABLE public.contact_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
 email text NOT NULL CHECK (char_length(email) <= 254 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 subject text NOT NULL CHECK (char_length(subject) BETWEEN 2 AND 200),
 message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 5000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT (name, email, subject, message) ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit messages" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (char_length(name) BETWEEN 2 AND 100 AND char_length(subject) BETWEEN 2 AND 200 AND char_length(message) BETWEEN 10 AND 5000);
CREATE INDEX contact_messages_email_created ON public.contact_messages (email, created_at);
CREATE FUNCTION public.limit_contact_submissions() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 PERFORM pg_advisory_xact_lock(hashtext(lower(NEW.email)));
 IF EXISTS (SELECT 1 FROM public.contact_messages WHERE lower(email) = lower(NEW.email) AND created_at > now() - interval '60 seconds') THEN
 RAISE EXCEPTION 'Please wait a minute before sending another message.';
 END IF;
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.limit_contact_submissions() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER limit_contact_submissions BEFORE INSERT ON public.contact_messages FOR EACH ROW EXECUTE FUNCTION public.limit_contact_submissions();