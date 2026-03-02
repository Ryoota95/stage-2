import { Request, Response } from "express";
import {  post, product } from "../modules/product";

export const getProduct = (req:Request , res:Response) => {
    res.json(product)

}

export const createProduct = (req:Request , res:Response) => { 
  
    const { name , price} = req.body

    const newProduct: post = {
        id:product.length +1,
        name,
        price
    }

    product.push(newProduct)
    res.status(201).json(newProduct);
}
