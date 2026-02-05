import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { supabaseAdmin } from "@/lib/server";
import { bookmarkData } from "@/types/video";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { data, error } = await supabaseAdmin
      .from("bookmarks")
      .select("video_id, videos(video_title, id)")
      .eq("user_id", session.user.id);

    if (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Error fetching bookmarks:", error);
      }
      return NextResponse.json(
        { success: false, message: "Failed fetching bookmarks", status: 500 },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Error in bookmarks API:", error);
    }
    return NextResponse.json(
      { success: false, message: "Internal server error", status: 500 },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", status: 401 },
        { status: 401 }
      );
    }

    if (!body?.data?.video_id) {
      return NextResponse.json(
        { success: false, message: "video_id is required", status: 400 },
        { status: 400 }
      );
    }

    const newBookmarkVideo: bookmarkData = {
      user_id: session.user.id,
      video_id: body.data.video_id,
    };

    const { data, error } = await supabaseAdmin
      .from("bookmarks")
      .insert(newBookmarkVideo)
      .select();

    if (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Error inserting bookmark:", error);
      }
      return NextResponse.json(
        {
          success: false,
          message: "Failed to create bookmark",
          status: 500,
          error,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Video Bookmarked successfully" },
      { status: 200 }
    );
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("Error in bookmarks API:", error);
    }
    return NextResponse.json(
      { success: false, message: "Internal server error", status: 500 },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextResponse) {
  try {
    const body = await request.json();

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", status: 401 },
        { status: 401 }
      );
    }

    if (!body?.data?.video_id) {
      return NextResponse.json(
        { success: false, message: "video_id is required", status: 400 },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("bookmarks")
      .delete()
      .eq("video_id", body.data.video_id);

    if (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Error inserting bookmark:", error);
      }
      return NextResponse.json(
        {
          success: false,
          message: "Failed to create bookmark",
          status: 500,
          error,
        },
        { status: 500 }
      );
    }
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error("Error occur while attempting to delete bookmark", error);
  }
}
