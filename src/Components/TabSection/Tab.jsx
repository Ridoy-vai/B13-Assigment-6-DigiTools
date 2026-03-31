import React, { useEffect } from 'react';

const Tab = ({ setActiveTab, ActiveTab, Carts, AddProduct }) => {
    useEffect(() => {
        if (AddProduct === "Product_go") {
            setActiveTab("Product_Tab");
        }
    }, [AddProduct, setActiveTab]);

    function ProductButtonHandle() {
        setActiveTab("Product_Tab");
    }

    return (
        <div className="tabs max-w-7xl mx-auto justify-center gap-5 mb-3" >
            <input type="radio" name="my_tabs_1" className="tab px-6 md:px-10 checked:bg-[#9514FA] checked:text-white font-bold border border-[#9514FA] rounded-full transition-all" aria-label="Products" onClick={() => ProductButtonHandle()} checked={ActiveTab === "Product_Tab"} readOnly />
            <input type="radio" name="my_tabs_1" className="tab px-10  checked:bg-[#9514FA] checked:text-white font-bold rounded-4xl border border-[#9514FA]" aria-label={Carts.length === 0 ? "cart" : `Cart(${Carts.length})`} onClick={() => setActiveTab("Not_Product_Tab")} />
        </div>
    );
};

export default Tab;