import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/* ============================================
 * Next.js Middleware
 * ============================================
 * Auth middleware is disabled for now.
 * All routes are accessible without login.
 * Re-enable route protection when auth is ready.
 * ============================================ */

export function middleware(_request: NextRequest) {
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
