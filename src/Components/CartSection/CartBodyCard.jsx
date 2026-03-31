import React from 'react';

const CartBodyCard = ({ item, handleRemove }) => {

    return (
        <div className=" w-full content-center bg-[#F9FAFC] rounded-xl ">
            <div className="flex flex-row justify-between items-center p-6">
                <div className='flex flex-row gap-6 items-center'>
                    <span className='rounded-full bg-white border border-[#F2F2F2] p-4'>
                        <img className='w-12 h-12 items-center' src={item.image} alt="" />
                    </span>
                    <span>
                        <h2 className="card-title">{item.name}</h2>
                        <p>{item.price}</p>
                    </span>
                </div>
                <p className='btn bg-transparent text-[#FF3980] border-none' onClick={() => handleRemove(item.id, item.name)}>remove</p>
            </div>
        </div>
    );
};

export default CartBodyCard;