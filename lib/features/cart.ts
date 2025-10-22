import { createSlice } from "@reduxjs/toolkit"

export type CartState = {
  products: CartItem[]
  totalItems: number
  totalPrice: number
}

const initialState: CartState = {
  products: [],
  totalItems: 0,
  totalPrice: 0,
}

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add: (state, action) => {
      const newProduct = action.payload as Product
      state.totalItems += 1
      state.totalPrice += newProduct.price
      const existingCartItem = state.products.find(
        (cartItem) => cartItem.product.id === newProduct.id
      )
      if (!existingCartItem) {
        state.products.push({ product: newProduct, quantity: 1 })
      } else {
        existingCartItem.quantity += 1
        state.products.map((item) =>
          item.product.id === existingCartItem.product.id
            ? existingCartItem
            : item
        )
      }
    },
    remove: (state, action) => {
      const removedProduct = action.payload as Product
      state.totalItems -= 1
      state.totalPrice -= removedProduct.price
      const cartItemQuantity = state.products.find(
        (cartItem) => cartItem.product.id === removedProduct.id
      )?.quantity
      if (cartItemQuantity === 1) {
        state.products.filter((item) => item.product.id !== removedProduct.id)
      } else {
        state.products.map((item) =>
          item.product.id === removedProduct.id
            ? { ...removedProduct, quantity: item.quantity - 1 }
            : item
        )
      }
    },
  },
})

export const { add, remove } = cartSlice.actions

export default cartSlice.reducer
