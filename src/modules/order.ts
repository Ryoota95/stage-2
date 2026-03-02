export interface Order {
  id: number
  productId: number
  quantity: number
  totalPrice: number
}

export const orders: Order[] = [
    {id:1, productId:2, quantity:3, totalPrice:10000000},

    {id:4, productId:5, quantity:6, totalPrice:1000000}
 
]