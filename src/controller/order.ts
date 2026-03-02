import { Request, Response } from "express"
import { orders, Order } from "../modules/order"




export const getOrder = (req: Request, res: Response) => {
    res.json(orders)
}

export const addOrder = (req:Request , res:Response) => { 
  
    const {  productId, quantity, totalPrice} = req.body

    const newProduct: Order = {
        id:orders.length +1,
        productId,
        quantity,
        totalPrice
    }

    orders.push(newProduct)
    res.status(201).json(newProduct);
}
