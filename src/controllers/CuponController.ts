import { Prisma } from "../generated/prisma/client";
import prisma from "../config/Prisma";
import { Request, Response } from "express";

export class CuponController {
    public static async createCupon(request: Request, response: Response){
        try{
            const{nome, desconto} = request.body
            const createInput: Prisma.CuponCreateInput = {
                nome: nome,
                desconto: desconto,
                
            };
            const createCupon = await prisma.cupon.create({
                data: createInput
            });
            response.status(201).json(createCupon);
        }
        catch(error:any){
            response.status(500).json({error: error.message});
        }
    }

    public static async readCupon(request: Request, response: Response){
        try{
            const {cuponId} = request.params;
            const foundCupon = await prisma.cupon.findUnique({
                where: {
                    id: String(cuponId)
                },
                include:{
                    listaUsuarios:true,
                    
                }
            });
            response.status(200).json(foundCupon);
        }
        catch(error:any){
            response.status(500).json({error: error.message});
        }
    }

    public static async readAllCupons(request: Request, response: Response){
        try{
            const cupons = await prisma.cupon.findMany({
                
            });
            response.status(200).json(cupons);
        }
        catch(error:any){
            response.status(500).json({error: error.message});
        }
    }
    
    public static async updateCupon(request: Request, response: Response){
        try{
            const {cuponId} = request.params;
            const {codigo: nome, desconto} = request.body;

            const updateInput: Prisma.CuponUpdateInput = { 
                nome: nome,
                desconto: desconto,
                
            };

            const updatedCupon = await prisma.cupon.update({
                where: {
                    id: String(cuponId)
                },
                data: updateInput
            });

            response.status(200).json(updatedCupon);
        }
        catch(error:any){
            response.status(500).json({error: error.message});
        }
    }

    public static async deleteCupon(request: Request, response: Response){
        try{
            const {cuponId} = request.params;
            const deletedCupon = await prisma.cupon.delete({
                where: {
                    id: String(cuponId)
                }
            });
            response.status(200).json(deletedCupon);
        }
        catch(error:any){
            response.status(500).json({error: error.message});
        }
    }
}

