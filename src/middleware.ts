// middleware.ts
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
        const token = await getToken({
                req: request,
                secret: process.env.NEXTAUTH_SECRET
        })

        const isAuthenticated = !!token

        // Protected routes
        const protectedPaths = ['/bookmark', '/settings']
        const isProtectedPath = protectedPaths.some(path =>
                request.nextUrl.pathname.startsWith(path)
        )

        // If trying to access protected route without auth
        if (isProtectedPath && !isAuthenticated) {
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

