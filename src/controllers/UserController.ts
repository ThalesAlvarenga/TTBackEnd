import { Prisma } from "../generated/prisma/client";
import prisma from "../config/Prisma";
import { Request, Response } from "express";

export class UserController {
    
    public static async createUser(request: Request, response: Response){
        try{
            const{nome, cpf, email, telefone, senha} = request.body
            const creatInput: Prisma.UserCreateInput = {
                nome: nome,
                cpf: cpf,
                email: email,
                telefone: telefone,
                senha:senha,
            }
            const createUser = await prisma.user.create({
                data: creatInput
            })
            response.status(201).json(createUser)
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }
    public static async readUser(request: Request, response: Response){
        try{
            
            const {userId} = request.params;
            const foundUser = await prisma.user.findUnique({
                where: {
                    id: String(userId),
                },

                include:{
                    listaCadastrados:true,
                    listaCupons:true,
                    listaCarrinho:true,
                    listaFavoritos:true,
                    listaPedidos:true
                }
            });
            response.status(200).json(foundUser)
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }
    public static async readAllUsers(request: Request, response: Response){
        try{
             
            const users = await prisma.user.findMany({
                include:{
                    listaCadastrados:true,
                    listaCupons:true,
                    listaCarrinho:true,
                    listaFavoritos:true,
                    listaPedidos:true
                }
            })
            response.status(200).json(users)
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }
    public static async updateUser(request: Request, response: Response){
        try{
            const {userId} = request.params;
            const{nome, cpf, email, telefone, senha,listaCadastrados, listaCupons,listaCarrinho,listaFavoritos,listaPedidos} = request.body;
            
            const createInput: Prisma.UserUpdateInput ={
                nome: nome,
                cpf: cpf,
                email: email,
                telefone: telefone,
                senha:senha,
                listaCadastrados: listaCadastrados,
                listaCupons: listaCupons,
                listaCarrinho:listaCarrinho,
                listaFavoritos:listaFavoritos,
                listaPedidos:listaPedidos

            };
            const updateUser = await prisma.user.update({
                data: createInput,
                where: {
                    id: String(userId)
                },
            });
            
            response.status(200).json(updateUser);
        }catch(error:any){
            response.status(500).json({error: error.message});
        }
    }
    public static async upsertUser(request: Request, response: Response){
        try{
            
            const {userId} = request.params
            const {nome, cpf, email, telefone, senha} = request.body;
            const createInput: Prisma.UserCreateInput ={
                nome: nome,
                cpf: cpf,
                email: email,
                telefone: telefone,
                senha:senha,
            };
            const updateInput: Prisma.UserUpdateInput ={
                nome: nome,
                cpf: cpf,
                email: email,
                telefone: telefone,
                senha:senha,
            };

            const upsertUser = await prisma.user.upsert({
                create: createInput,
                update: updateInput,
                where: {
                    id: String(userId),
                }
            });
            response.status(200).json(upsertUser);
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }

     public static async deleteUser(request: Request, response: Response){
        try{
            
            const { userId } = request.params
           
           
            const deleteUser = await prisma.user.delete({
                where: {
                    id: String(userId),
                },
                
            });
            response.status(200).json(deleteUser);
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }
    
    
   
}

/*
*Url 1 metodo 1
*Url 2 metodo 2
* 
* 
* 
* */

