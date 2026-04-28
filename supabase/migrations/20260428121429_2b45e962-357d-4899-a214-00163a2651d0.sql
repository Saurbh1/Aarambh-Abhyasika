-- Fix function search_path
CREATE OR REPLACE FUNCTION public.validate_review()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = public
AS $$
BEGIN
  IF NEW.rating < 1 OR NEW.rating > 5 THEN
    RAISE EXCEPTION 'Rating must be between 1 and 5';
  END IF;
  IF length(trim(NEW.name)) < 2 OR length(NEW.name) > 80 THEN
    RAISE EXCEPTION 'Name must be 2-80 characters';
  END IF;
  IF length(trim(NEW.message)) < 10 OR length(NEW.message) > 1000 THEN
    RAISE EXCEPTION 'Review message must be 10-1000 characters';
  END IF;
  RETURN NEW;
END $$;

-- Restrict has_role execute to authenticated only
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;

-- Tighten review insert policy with sane checks (defense in depth alongside trigger)
DROP POLICY IF EXISTS "Anyone can submit a review" ON public.reviews;
CREATE POLICY "Anyone can submit a review" ON public.reviews
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    rating BETWEEN 1 AND 5
    AND length(trim(name)) BETWEEN 2 AND 80
    AND length(trim(message)) BETWEEN 10 AND 1000
    AND approved = true
  );

-- Prevent listing all files in review-photos bucket; keep public read of known URLs
DROP POLICY IF EXISTS "Public can view review photos" ON storage.objects;
-- (No SELECT policy = files only accessible via signed/public URL via storage render endpoint;
--  since bucket is public, direct object URLs still work without listing.)
