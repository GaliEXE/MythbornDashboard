import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
    try{
        const token = await getToken({ req: req as any, secret: process.env.NEXTAUTH_SECRET });
        const { title, description, stepsToRecreate, attachments} = await req.json();

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401});
        }

        const userRoles = (token.roles || []) as string[];
        const reporter = token.name || 'Unknown';

        const ownerRole = '1430984999456215372';
        const devRole = '1430985067294883941';

        const canPostDirectly = userRoles.includes(ownerRole) || userRoles.includes(devRole);

        if (canPostDirectly){
            await prisma.bug.create({
                data: {
                    title,
                    description,
                    reporter,
                    status: 'open',
                },
            });
        } else {
            await prisma.pending_bugs.create({
                data: {
                    title,
                    description,
                    reporter,
                    stepsToRecreate,
                    attachments,
                },
            });
        }

        return NextResponse.json({ success: true});
    } catch (error) {
        console.error('Bug Submission Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}