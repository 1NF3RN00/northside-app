import { NextResponse }
from "next/server";

import { createClient }
from "@supabase/supabase-js";

const supabase =
  createClient(
    process.env
      .NEXT_PUBLIC_SUPABASE_URL!,
    process.env
      .SUPABASE_SERVICE_ROLE_KEY!
  );

export async function GET(
  req: Request
) {

  try {

    const { searchParams } =
      new URL(req.url);

    const email =
      searchParams.get("email");

    if (!email) {

      return NextResponse.json(
        {
          success: false,
          error: "Missing email",
        },
        {
          status: 400,
        }
      );
    }

    const { data, error } =
      await supabase
        .from("brains")
        .select("*")
        .eq("email", email)
        .single();

    if (error) {

      throw error;
    }

    return NextResponse.json(data);

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}