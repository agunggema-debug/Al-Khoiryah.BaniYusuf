import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { kodeLookupSchema } from "@/lib/spmb-schema";
import { findRegistrationByKode, getPublicStatusView } from "@/lib/spmb-store";

export async function GET(request: NextRequest) {
  const rawKode = request.nextUrl.searchParams.get("kode") ?? "";
  try {
    const parsed = kodeLookupSchema.safeParse(rawKode);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Format nomor pendaftaran tidak valid.",
        },
        { status: 400 }
      );
    }

    const record = await findRegistrationByKode(parsed.data);
    if (!record) {
      return NextResponse.json(
        {
          error: `Nomor pendaftaran ${parsed.data} tidak ditemukan. Periksa kembali kode Anda.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: getPublicStatusView(record) });
  } catch (error) {
    console.error("SPMB cek-status error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memeriksa status pendaftaran." },
      { status: 500 }
    );
  }
}
