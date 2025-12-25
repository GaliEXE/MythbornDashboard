import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import getServerSession from 'next-auth';
import { authConfig } from '@/app/api/auth/[...nextauth]/route';

// GET - Fetch user profile
export async function GET() {
  const session = await getServerSession(authConfig).auth();
  if (!session?.user?.name) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Find the user
  let user = await prisma.userProfile.findUnique({
    where: { name: session.user.name }, 
  });

  if (!user) {
    // Create if not exists
    user = await prisma.userProfile.create({
      data: {
        name: session.user.name,
        userRoles: session.user.roles ? session.user.roles.join(',') : '',
      },
    });
  } else {
    // Sync roles from session in case they changed
    await prisma.userProfile.update({
      where: { userId: user.userId },
      data: {
        userRoles: session.user.roles ? session.user.roles.join(',') : '',
      },
    });
    // Refresh user object
    user = await prisma.userProfile.findUnique({
      where: { userId: user.userId },
    });
  }

  return NextResponse.json(user);
}

// PUT - Update user profile
export async function PUT(request: Request) {
    const session = await getServerSession(authConfig).auth();
    if (!session?.user?.name) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { status, description } = await request.json();

    const updated = await prisma.userProfile.update({
        where: { name: session.user.name },
        data: {
            status,
            description,
        },
    });

    return NextResponse.json(updated);
}
