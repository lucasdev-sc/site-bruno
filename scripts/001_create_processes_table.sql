-- Create processes table
CREATE TABLE IF NOT EXISTS public.processes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  pdf_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable public read access (no authentication required)
ALTER TABLE public.processes ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read processes
CREATE POLICY "Anyone can view processes"
  ON public.processes
  FOR SELECT
  USING (true);

-- For now, allow anyone to insert/update/delete (admin panel without password)
-- In production, you should add proper authentication
CREATE POLICY "Anyone can insert processes"
  ON public.processes
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update processes"
  ON public.processes
  FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete processes"
  ON public.processes
  FOR DELETE
  USING (true);
