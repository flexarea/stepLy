import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/server';
import { VideoData } from '@/types/video';

const cloudflareAccountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const cloudflareApiToken = process.env.CLOUDFLARE_API_TOKEN;
export async function POST(request: Request) {


	const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${cloudflareAccountId}/stream`, {
		method: 'GET',
		headers: {
			Authorization: `Bearer ${cloudflareApiToken}`
		}
	})

	const cloudflareData = await response.json();

	const videosMetadata: VideoData[] = cloudflareData.result.map(
		({ uid: cloudflare_video_id, size: file_size, meta: { name: video_title } }: any) => ({
			cloudflare_video_id,
			file_size,
			video_title
		})
	);


	const { data, error } = await supabaseAdmin.from("videos").insert(videosMetadata).select()

	if (error) {
		return NextResponse.json({
			success: false,
			message: 'Error inserting video',
			error: error.message
		}, { status: 500 });
	}



	return NextResponse.json({
		success: true,
		message: 'videos inserted successfully',
		data: data
	});
}

