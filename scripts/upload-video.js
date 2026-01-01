// upload-video.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Upload } from 'tus-js-client';
import dotenv from 'dotenv';
import { recordingMetadata } from '../local/recorded_tutorials/metadata.js'
dotenv.config({ path: ".env.local" });


// access current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const CUSTOMER_SUBDOMAIN = process.env.CLOUDFLARE_CUSTOMER_SUBDOMAIN;

if (!ACCOUNT_ID || !API_TOKEN) {
  console.error("Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN in .env file");
  process.exit(1);
}

// Get file from command line
/*
 *
const fileName = process.argv[2];
const videoTitle = process.argv[3] || fileName;
 * */


/*
 *
  if (!fileName) {
    console.error("Usage: node upload-video.js <filename> [title]");
    console.error("Example: node upload-video.js test.mp4 'My Video'");
    process.exit(1);
  }
 * */

//const filePath = path.resolve(process.cwd(), fileName);


// Check if file exists
/*
 *
if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}
 * */

/*
const fileStream = fs.createReadStream(filePath);
const fileSize = fs.statSync(filePath).size;
 * */

/*
console.log(`\n Starting upload for: ${fileName}`);
console.log(` File size: ${(fileSize / 1024 / 1024).toFixed(2)} MB\n`);

 * */

const uploadVideoBatch = () => {
  recordingMetadata.forEach((val) => {
    const { pathName, fileName, videoTitle } = val;
    const filePath = path.resolve(pathName, fileName)

    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      process.exit(1);
    }

    const fileStream = fs.createReadStream(filePath);
    const fileSize = fs.statSync(filePath).size;

    console.log(`\n Starting upload for: ${fileName}`);
    console.log(` File size: ${(fileSize / 1024 / 1024).toFixed(2)} MB\n`);

    let mediaId = "";

    const upload = new Upload(fileStream, {
      endpoint: `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/stream`,
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
      },
      chunkSize: 50 * 1024 * 1024, // 50 MB chunks
      retryDelays: [0, 3000, 5000, 10000, 20000],
      metadata: {
        name: videoTitle,
        filetype: "video/mp4",
      },
      uploadSize: fileSize,
      onError: (error) => {
        console.error("\n Upload failed:", error.message);
        process.exit(1);
      },
      onProgress: (bytesUploaded, bytesTotal) => {
        const percentage = ((bytesUploaded / bytesTotal) * 100).toFixed(2);
        process.stdout.write(`\r Progress: ${percentage}%`);
      },
      onSuccess: () => {
        console.log("\n\n Upload successful!\n");
        console.log("Video ID:", mediaId);

        if (CUSTOMER_SUBDOMAIN) {
          console.log("\n Playback URLs:");
          console.log(`HLS: https://${CUSTOMER_SUBDOMAIN}/${mediaId}/manifest/video.m3u8`);
          console.log(`Thumbnail: https://${CUSTOMER_SUBDOMAIN}/${mediaId}/thumbnails/thumbnail.jpg`);
          console.log(`\n Copy this HLS URL to test in your player!`);
        } else {
          console.log("\n Tip: Add CLOUDFLARE_CUSTOMER_SUBDOMAIN to .env to see playback URLs");
          console.log("   Find it in Cloudflare dashboard → Stream → Any video URL");
        }

        console.log("\n View in dashboard:");
        console.log(`https://dash.cloudflare.com/?to=/:account/stream/videos/${mediaId}`);

      },
      onAfterResponse: (req, res) => {
        return new Promise((resolve) => {
          const mediaIdHeader = res.getHeader("stream-media-id");
          if (mediaIdHeader) {
            mediaId = mediaIdHeader;
          }
          resolve();
        });
      },
    });

    upload.start();
  })
  process.exit(0);
}
uploadVideoBatch();
