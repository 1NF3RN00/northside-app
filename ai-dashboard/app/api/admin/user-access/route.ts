import { NextResponse } from "next/server";

import { setUserAccessApproval } from "@/lib/admin/queries/userAccess";
import type { UserAccessAction } from "@/lib/admin/types";
import { verifyAdminRequest } from "@/lib/admin/verifyAdminRequest";

interface UserAccessRequestBody {
  id?: string | null;
  userId?: string | null;
  email?: string | null;
  action?: UserAccessAction;
}

export async function PATCH(request: Request) {
  const auth = await verifyAdminRequest(request);

  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: UserAccessRequestBody;

  try {
    body = (await request.json()) as UserAccessRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { id, userId, email, action } = body;

  if (action !== "approve" && action !== "reject") {
    return NextResponse.json(
      { error: "A valid action is required." },
      { status: 400 },
    );
  }

  if (!id && !email) {
    return NextResponse.json(
      { error: "A user access id or email is required." },
      { status: 400 },
    );
  }

  try {
    const user = await setUserAccessApproval(
      { accessId: id, userId, email },
      action,
      auth.user.email ?? "unknown",
    );

    return NextResponse.json({ user });
  } catch (error) {
    console.error("User access update error:", error);
    return NextResponse.json(
      { error: `Failed to ${action} user access.` },
      { status: 500 },
    );
  }
}
