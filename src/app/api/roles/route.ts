import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) return NextResponse.json({ error: "Missing User ID"}, { status: 400});

    const guildId = process.env.DISCORD_GUILD_ID!;
    const botToken = process.env.DISCORD_BOT_TOKEN!;


 try {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/members/${userId}`, {
      headers: {
        Authorization: `Bot ${botToken}`,
      },
    });

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json({ error: `Failed to fetch roles: ${errorText}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ roles: data.roles });
  } catch (error) {
    console.error("Error fetching user roles:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}