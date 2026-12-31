import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";

const allowedContentTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];
const maxImageSize = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user || !["ADMIN", "STAFF"].includes(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Image storage is not configured." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as HandleUploadBody;
    const response = await handleUpload({
      request,
      body,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("products/")) {
          throw new Error("Invalid product image path.");
        }

        return {
          addRandomSuffix: true,
          allowedContentTypes,
          maximumSizeInBytes: maxImageSize,
          validUntil: Date.now() + 5 * 60 * 1000,
        };
      },
    });

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "Could not authorize this image upload." },
      { status: 400 },
    );
  }
}
