import NextAuth, { type NextAuthConfig } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";
import { rolePermissions, type RoleName } from "@/lib/rolePermissions";

// ✅ Define NextAuth config
export const authConfig: NextAuthConfig = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async jwt({ token, account }: any) {
      token.roles = token.roles ?? [];

      // When user logs in for the first time or refreshes
      if (account) {
        try {
          const guildId = process.env.DISCORD_GUILD_ID!;
          const res = await fetch(
            `https://discord.com/api/users/@me/guilds/${guildId}/member`,
            { headers: { Authorization: `Bearer ${account.access_token}` } }
          );

          if (res.ok) {
            const member = await res.json();
            token.roles = member.roles ?? [];
            console.log("🔹 Discord Roles from API:", token.roles);
          } else {
            console.warn("⚠️ Discord role fetch failed:", res.status);
          }
        } catch (err) {
          console.error("❌ Discord Roles Fetch Failed", err);
        }
      }

      return token;
    },

    async session({ session, token }: any) {
      if (session.user) {
        const ids = Array.isArray(token.roles) ? token.roles : [];

        // ✅ Map Discord Role IDs → Friendly names
        const roles = ids
          .map((id: string | number) => rolePermissions[id])
          .filter((r: RoleName | undefined): r is RoleName => Boolean(r));

        console.log("🎯 Final mapped roles:", roles);

        session.user.discordId = token.discordId;
        session.user.roles = roles; // ✅ Pass to session
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

// ✅ Export handlers
const { handlers } = NextAuth(authConfig);
export const GET = handlers.GET;
export const POST = handlers.POST;
