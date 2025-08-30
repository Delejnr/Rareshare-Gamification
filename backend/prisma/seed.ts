import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient();


async function main() {
await prisma.user.create({ data: { username: "demo_user" } });
}


main().catch(console.error).finally(() => prisma.$disconnect());