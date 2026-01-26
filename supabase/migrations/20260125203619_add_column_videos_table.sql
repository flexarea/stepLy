ALTER TABLE public.videos
ADD COLUMN action_timestamp JSONB DEFAULT '{}';
