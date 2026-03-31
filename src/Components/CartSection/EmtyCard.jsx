import React from 'react';

const EmtyCard = ({ setActiveTab, AddProduct, setAddProduct }) => {

    function handleMoreProduct() {
        setActiveTab("Product_Tab")
        if (AddProduct === "AddProduct_click")
            setAddProduct("Product_go")
    }
    return (
        <div className=' flex flex-col text-center items-center space-y-4'>
            <h1 className='text-4xl font-bold'>Your Cart is Emty</h1>
            <p className='text-1xl'>Please Add Some Product</p>
            <button className='btn btn-primary' onClick={() => handleMoreProduct()}>Add more product</button>
        </div>
    );
};

export default EmtyCard;