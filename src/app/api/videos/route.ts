import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/server';
import { testVideos } from '@/lib/database/seeds/video_seeds';

export async function POST(request: Request) {


	const { data, error } = await supabaseAdmin
		.from("videos")
		.insert(testVideos[0])
		.select()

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
