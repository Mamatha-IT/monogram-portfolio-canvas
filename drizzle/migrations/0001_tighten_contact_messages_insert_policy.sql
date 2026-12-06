DROP POLICY IF EXISTS "Anyone can send a contact message" ON public.contact_messages;

CREATE POLICY "Visitors can send a valid contact message"
ON public.contact_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(btrim(email)) BETWEEN 5 AND 255
  AND btrim(email) ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND char_length(btrim(subject)) BETWEEN 3 AND 150
  AND char_length(btrim(message)) BETWEEN 10 AND 2000
);