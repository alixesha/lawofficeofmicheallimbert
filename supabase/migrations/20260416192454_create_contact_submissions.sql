/*
  # Create Contact Submissions Table

  ## Summary
  Creates a table to store contact form submissions from the Lambert Law Firm website.

  ## New Tables
  - `contact_submissions`
    - `id` (uuid, primary key) - Unique identifier
    - `name` (text) - Submitter's full name
    - `email` (text) - Submitter's email address
    - `phone` (text) - Optional phone number
    - `service` (text) - Selected practice area
    - `message` (text) - The message content
    - `created_at` (timestamptz) - When the submission was created

  ## Security
  - RLS enabled: only authenticated staff can read submissions
  - INSERT policy allows anyone (public) to submit the contact form
  - SELECT/UPDATE/DELETE restricted to authenticated users
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  service text DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);
