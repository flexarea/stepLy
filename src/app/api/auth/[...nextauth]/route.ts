import NextAuth, { AuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google";


export const authOptions: AuthOptions = {
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET
		})
	],
	pages: {
		signIn: '/login',
		signOut: '/login',
	},
	callbacks: {
		async signIn({ user, account, profile, email, credentials }) {
			if (account?.provider === "google") {
				//return profile?.email_verified && profile?.email?.endsWith("@middlebury.edu")
			}
			return true
		},
		async redirect({ url, baseUrl }) {
			return baseUrl
		},
		async session({ session, token, user }) {
			return session
		},
	},
	session: {
		strategy: "database"
	}
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
