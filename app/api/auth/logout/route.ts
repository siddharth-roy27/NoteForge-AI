import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function POST() {
  const res = NextResponse.json({ message: "Logged out" });

  res.cookies.delete("sb-access-token");
  res.cookies.delete("sb-refresh-token");

  return res;
}
