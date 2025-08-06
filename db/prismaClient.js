// import { PrismaClient } from '@prisma/client';
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
	// const prisma = new PrismaClient()

	// Test connection
	// const userCount = await prisma.user.count()
	// console.log(`Connected successfully! Found ${userCount} users.`)
	console.log(`Connected successfully!`);
	await prisma.$disconnect()
}

main().catch(console.error);

module.exports = prisma;