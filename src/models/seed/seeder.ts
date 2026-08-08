import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";
import { UserSeeder } from "./UserSeeder";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not defined");
}

const adapter = new PrismaPg(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.$connect();

    await UserSeeder(prisma, 20);
    
}

main()
    .then(async()=>{
        await prisma.$disconnect();
    })
    .catch(async(e) =>{
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });