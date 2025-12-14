-- Add cloudflare_video_id
ALTER TABLE videos
ADD COLUMN cloudflare_video_id TEXT NOT NULL;

-- Drop old columns
ALTER TABLE videos
DROP COLUMN video_link,
DROP COLUMN thumbnail_path;
