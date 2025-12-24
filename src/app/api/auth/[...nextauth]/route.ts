import NextAuth, { AuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import { SupabaseAdapter, SupabaseAdapterOptions } from "@auth/supabase-adapter";

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseSecret = process.env.SUPABASE_SERVICE_ROLE_KEY!

const googleClientId = process.env.GOOGLE_CLIENT_ID!
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET!


export const authOptions: AuthOptions = {
	providers: [
		GoogleProvider({
			clientId: googleClientId,
			clientSecret: googleClientSecret
		})
	],
	adapter: SupabaseAdapter({
		url: supabaseUrl,
		secret: supabaseSecret
	}),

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
