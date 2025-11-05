import {create} from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItemType, cartStoresActionstype, CartStoresStateType, ProductType } from "../data";


const useCartStore = create<CartStoresStateType & cartStoresActionstype>()(
  persist(
    (set) => ({
  

    cart: [],
  
    addToCart: (product) =>
    
     set((state) => 
      // ({
      //   cart: [...state.cart,  product],
      // })
      {
        const existingIndex = state.cart.findIndex(p=>
          p.id === product.id &&
          p.selectedSize === product.selectedSize &&
          p.selectedColor === product.selectedColor 
        ) 

        if(existingIndex !== -1){
          const updatedCart = [...state.cart]
          updatedCart[existingIndex].quantity += product.quantity ||  1;
          return {cart : updatedCart};
        }

        return { 
          cart: [
            ...state.cart,
            {
              product,
              quantity:1,
              selectedSize: product.selectedSize,
              selectedColor: product.selectedColor,
            }
          ]
        }

      }),
    removeFromCart: (product:ProductType) =>
    set((state) => ({
        cart: state.cart.filter((p) => p.id !== product.id)
      })),

    clearCart: () => set({ cart: [] }),
    }),

    {
      name:"cart",
      storage:createJSONStorage(()=> localStorage),
    }
  )
 
);

export default useCartStore;
