import { Prisma } from "../generated/prisma/client";
import prisma from "../config/Prisma";
import { Request, Response } from "express";

export class ProductController {
    public static async createProduct(request: Request, response: Response){
        try{ 

            const{nome, descricao, preco, vendedor} = request.body;
            const createInput: Prisma.ProductCreateInput = {
                nome: nome,
                descricao: descricao,
                preco: preco,
                vendedor: { connect: { id: vendedor } },
            }
            const createProduct = await prisma.product.create({
                data: createInput
            })
            response.status(201).json(createProduct)
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }

    public static async readProduct(request: Request, response: Response){
        try{
            const {productId} = request.params
            const foundProduct = await prisma.product.findUnique({
                where: {
                    id: String(productId)
                },
                include:{
                    listaCarrinho: true,
                    listaFavoritos:true,

                }
            });
            response.status(200).json(foundProduct)
        }
        catch(error:any){
            response.status(500).json({error: error.message})
        }
    }

    public static async readAllProducts(request: Request, response: Response){
        try{
            const products = await prisma.product.findMany({
                include:{
                    listaCarrinho: true,
                    listaFavoritos:true,

                }
            })
            response.status(200).json(products)
        }catch(error:any){
            response.status(500).json({error: error.message})
        }
    }

    public static async updateProduct(request: Request, response: Response){
        try{
            const {productId} = request.params
            const {nome, descricao, preco, vendedor,listaCarrinho, listaFavoritos } = request.body;

            const updateInput: Prisma.ProductUpdateInput = {
                nome: nome, 
                descricao: descricao ,
                preco: preco ,
                vendedor: { connect: { id: vendedor } },
                listaCarrinho:listaCarrinho,
                listaFavoritos: listaFavoritos,
            };

            const updatedProduct = await prisma.product.update({
                where: { 
                    id: String(productId )
                },
                data: updateInput
            });

            response.status(200).json(updatedProduct);
        } catch (error: any) {
            response.status(500).json({ error: error.message });
        }
    }

    public static async deleteProduct(request: Request, response: Response){
        try{
            const {productId} = request.params
            const deletedProduct = await prisma.product.delete({
                where: {
                    id: String(productId)
                }
            });
            response.status(200).json(deletedProduct);
        } catch (error: any) {
            response.status(500).json({ error: error.message });
        }
    }
}

