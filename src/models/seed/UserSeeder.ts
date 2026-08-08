import { Prisma, PrismaClient } from "../../generated/prisma/client";
import { fakerPT_BR } from "@faker-js/faker";
import { faker } from "@faker-js/faker";

export async function UserSeeder(prisma: PrismaClient, numUser: number) {

    const users: Prisma.UserCreateInput[] = [];

    for (let i = 0; i < numUser; i++) {
        users.push({
            nome: fakerPT_BR.person.fullName(),
            cpf: fakerPT_BR.string.numeric(11),
            email: fakerPT_BR.internet.email(),
            telefone: fakerPT_BR.phone.number(),
            senha:fakerPT_BR.internet.password()
        }) 
    }
    await prisma.user.createMany({
        data: users
    })
}
