/*
  # Create Couple Website Schema

  1. New Tables
    - `photos`
      - `id` (uuid, primary key)
      - `title` (text) - Description of the photo
      - `image_url` (text) - URL to the photo
      - `location` (text) - Where the photo was taken
      - `date_taken` (date) - When the photo was taken
      - `created_at` (timestamptz) - When added to database
      - `order_index` (integer) - For custom ordering
    
    - `bible_readings`
      - `id` (uuid, primary key)
      - `date` (date, unique) - Specific date for the reading
      - `verse_reference` (text) - Bible verse reference (e.g., "João 3:16")
      - `verse_text` (text) - The actual verse text
      - `reflection` (text) - Personal reflection or notes
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on both tables
    - Allow public read access (since it's for your girlfriend)
    - Only authenticated users can insert/update/delete
*/

CREATE TABLE IF NOT EXISTS photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  location text DEFAULT '',
  date_taken date,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bible_readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date UNIQUE NOT NULL,
  verse_reference text NOT NULL,
  verse_text text NOT NULL,
  reflection text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE bible_readings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view photos"
  ON photos FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert photos"
  ON photos FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update photos"
  ON photos FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete photos"
  ON photos FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can view bible readings"
  ON bible_readings FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert bible readings"
  ON bible_readings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update bible readings"
  ON bible_readings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete bible readings"
  ON bible_readings FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS photos_order_idx ON photos(order_index);
CREATE INDEX IF NOT EXISTS bible_readings_date_idx ON bible_readings(date);