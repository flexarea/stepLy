// upload-video.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Upload } from "tus-js-client";
import dotenv from "dotenv";
import { recordingMetadata } from "../local/recorded_tutorials/metadata.js";
import { promise } from "zod";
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
  console.error(
    "Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN in .env file"
  );
  process.exit(1);
}

const uploadSingleVideo = (videoData) => {
  return new Promise((resolve, reject) => {
    const { pathName, fileName, videoTitle } = videoData;
    const filePath = path.resolve(pathName, fileName);

    if (!fs.existsSync(filePath)) {
      reject(new Error(`File not found: ${filePath}`));
      return;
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
      chunkSize: 5 * 1024 * 1024, // 50 MB chunks
      retryDelays: [0, 3000, 5000, 10000, 20000],
      metadata: {
        name: videoTitle,
        filetype: "video/mp4",
      },
      uploadSize: fileSize,
      onError: (error) => {
        console.error("\n Upload failed:", error.message);
        reject(error);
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
          console.log(
            `HLS: https://${CUSTOMER_SUBDOMAIN}/${mediaId}/manifest/video.m3u8`
          );
          console.log(
            `Thumbnail: https://${CUSTOMER_SUBDOMAIN}/${mediaId}/thumbnails/thumbnail.jpg`
          );
          console.log(`\n Copy this HLS URL to test in your player!`);
        } else {
          console.log(
            "\n Tip: Add CLOUDFLARE_CUSTOMER_SUBDOMAIN to .env to see playback URLs"
          );
          console.log(
            "   Find it in Cloudflare dashboard → Stream → Any video URL"
          );
        }

        console.log("\n View in dashboard:");
        console.log(
          `https://dash.cloudflare.com/?to=/:account/stream/videos/${mediaId}`
        );

        resolve({ mediaId, fileName });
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
  });
};

const uploadVideoBatch = async () => {
  try {
    for (const video of recordingMetadata) {
      const result = await uploadSingleVideo(video);
      console.log(`${result.fileName} ID: ${result.mediaId}`);
    }
    console.log("\n\n==== All uploads completed ====");
    process.exit(0);
  } catch (error) {
    console.log("Batch Upload Failed");
    console.error(error);
    process.exit(1);
  }
};
uploadVideoBatch();
