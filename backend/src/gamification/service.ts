import { PrismaClient } from "@prisma/client";
import { badges } from "./badges";


const prisma = new PrismaClient();


const actionPoints: Record<string, number> = {
post: 10,
comment: 5,
like: 2,
checkin: 15
};


export async function awardPoints(userId: number, action: string) {
const points = actionPoints[action] || 0;
const user = await prisma.user.update({
where: { id: userId },
data: {
points: { increment: points },
logs: { create: { action, points } }
}
});
return { user, badges: badges.filter(b => user.points >= b.threshold) };
}


export async function getUserStats(userId: number) {
return prisma.user.findUnique({
where: { id: userId },
include: { logs: true }
});
}