import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      headers: corsHeaders,
    }
  );
}

export async function GET(request: Request) {

  try {

    const { searchParams } = new URL(request.url);

    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "Missing email" },
        {
          status: 400,
          headers: corsHeaders,
        }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data, error } = await supabase
      .from("businesses")
      .select("*")
      .ilike("email", email.trim())
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        {
          error: error.message,
        },
        {
          status: 500,
          headers: corsHeaders,
        }
      );
    }

    return NextResponse.json(
      data,
      {
        headers: corsHeaders,
      }
    );

  } catch (err) {

    console.error("BRAIN API ERROR:", err);

    return NextResponse.json(
      {
        error: "Server error",
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}