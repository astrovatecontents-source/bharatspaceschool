CREATE POLICY "Deny direct access to registration documents"
ON storage.objects FOR ALL
TO anon, authenticated
USING (bucket_id = 'registration-documents' AND false)
WITH CHECK (bucket_id = 'registration-documents' AND false);