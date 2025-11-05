import {z} from "zod"

export type ProductType ={
    id: string | number;
    name: string;
    shortDescription: string;
    description: string;
    price: number;
    sizes: string[];
    color:string[];
    images:Record<string, string>;
}

export type ProductsType = ProductType[]

export type CartItemsType = ProductType & {
    quantity: number;
    selectedSize: string;
    selectedColor: string;
};
export type CartItemType = CartItemsType[]

export const shippingFormSchema =z.object({
    name:z.string().min(1,"Name is required!"),
    email:z.email().min(1,"Email is required!"),
    phone:z.string().min(7,"phone number must be between 7 and 10 digits!").max(10,"phone number must be between 7 and 10 digits!").regex(/\d+$/, "Phone number must contain only number!"),
    adress:z.string().min(1,"adress is required!"),
    city:z.string().min(1,"city is required!"),
});

export type shippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema =z.object({
    cardHolder:z.string().min(1,"card holder is required!"),
    cardNumber:z.string().min(16,"card number is required!").max(16,"card number is required!"),
    expirationDate:z.string().regex(/^(0[1-9] | 1[0-2])\/\d{2}$/, "expiration date must be in MM/YY format!"),
    cvv:z.string().min(3,"cvv is required!").max(3,"cvv is required!"),
});

export type paymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoresStateType = {
    cart: CartItemType;
};

export type cartStoresActionstype = {
    addToCart: (product:CartItemsType ) => void;
    removeFromCart: (product: ProductType) => void;
    clearCart: () => void;
}