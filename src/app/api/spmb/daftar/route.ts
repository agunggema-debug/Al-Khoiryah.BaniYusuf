import { NextResponse } from "next/server";
import { z } from "zod";
import { spmbRegistrationSchema } from "@/lib/spmb-schema";
import { createRegistration, getPublicStatusView } from "@/lib/spmb-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = spmbRegistrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data pendaftaran belum lengkap atau tidak valid.",
          fieldErrors: z.flattenError(parsed.error).fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await createRegistration(parsed.data);

    return NextResponse.json(
      {
        message: "Pendaftaran berhasil dikirim.",
        data: getPublicStatusView(record),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("SPMB daftar error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menyimpan pendaftaran. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
