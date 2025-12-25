import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch all bugs
export async function GET() {
  try {
    const bugs = await prisma.bug.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bugs);
  } catch (error) {
    console.error("Error fetching bugs:", error);
    return NextResponse.json({ error: "Failed to fetch bugs" }, { status: 500 });
  }
}

// POST: Create a new bug
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, reporter } = body;

    const newBug = await prisma.bug.create({
      data: { title, description, reporter },
    });

    return NextResponse.json(newBug);
  } catch (error) {
    console.error("Error creating bug:", error);
    return NextResponse.json({ error: "Failed to create bug" }, { status: 500 });
  }
}

// PATCH: Update bug status
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const updatedBug = await prisma.bug.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(updatedBug);
  } catch (error) {
    console.error("Error updating bug:", error);
    return NextResponse.json({ error: "Failed to update bug" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
        return NextResponse.json({ error: "Missing Bug ID" }, { status: 400 });
    }

    try {
        await prisma.bug.delete({ where: { id }});
        return NextResponse.json({ success: true});
    } catch (err) {
        console.error("Error Deleting Bug: ", err);
        return NextResponse.json(
            { error: "Failed to delete bug" },
            { status: 500 }
        );
    }
}