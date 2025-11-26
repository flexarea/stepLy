```javascript
{
  "type": "module",
  "scripts": {
    "upload": "node upload-video.js"
  },
  "dependencies": {
    "dotenv": "^16.3.1",
    "tus-js-client": "^4.1.0"
  }
}
```

# Install dependencies
npm install

# Upload a video (make sure test.mp4 is in the same folder)
pnpm upload public/videos/forgetwifi.mp4 "How to forget WiFi"
```

## Step 5: Get Your HLS URL

After successful upload, the script will output:
```
✅ Upload successful!

📹 Video ID: abc123xyz789

🎬 Playback URLs:
HLS: https://customer-xxxxx.cloudflarestream.com/abc123xyz789/manifest/video.m3u8
