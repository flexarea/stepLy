// middleware.ts
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {

        const sessionToken = request.cookies.get('next-auth.session-token')

        if (sessionToken) {
                console.log(sessionToken)
        }

        if (!sessionToken) {
                const loginUrl = new URL('/login', request.url)
                loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname)
                return NextResponse.redirect(loginUrl)
        }

        return NextResponse.next()
}

export const config = {
        matcher: [
                '/bookmark/:path*',
                '/settings/:path*',
        ]
}

