import React from 'react';

import CartBodyCard from './CartBodyCard';
import EmtyCard from './EmtyCard';
import { toast } from 'react-toastify';

const CartBody = ({ Carts, setCarts, setActiveTab, AddProduct, setAddProduct }) => {

    let totalPrice = 0;

    for (const cart of Carts) {
        totalPrice = totalPrice + cart.price;
    }
    const handleRemove = (id, name) => {
        const updatedCart = Carts.filter(cart => cart.id !== id);
        setCarts(updatedCart);
        toast.success(`✅ ${name} removed from cart successfully!`)
    };

    const handleCheckout = () => {
        if (Carts.length === 0) {
            toast.warning("Your cart is empty!");
        } else {
            setCarts([]);
            toast.success("✅ All items checked out successfully!");
        }
    };

    return (
        <div className='max-w-5xl mx-auto space-y-7 p-10 bg-[#F2F2F2]'>
            {
                Carts.length > 0 && <div>
                    <h2 className='text-4xl font-bold mb-6'>Your Cart</h2>
                </div>
            }

            {
                Carts.length > 0 &&
                Carts.map(item => <CartBodyCard key={item.id} item={item} handleRemove={handleRemove} />)
            }
            {
                Carts.length === 0 && <EmtyCard setActiveTab={setActiveTab} setAddProduct={setAddProduct} AddProduct={AddProduct} />
            }

            {
                Carts.length > 0 && <div className="flex justify-between px-1">
                    <h2 className="card-title">Total:</h2>
                    <p className='card-title'>${totalPrice.toFixed(2)}</p>
                </div>
            }

            {
                Carts.length > 0 && <div className=" mb-10 ">
                    <button className='btn w-full bg-[#4F39F6] rounded-2xl p-7' onClick={() => handleCheckout()}>Proceed to Checkout</button>
                </div>
            }


        </div>
    );
};

export default CartBody;