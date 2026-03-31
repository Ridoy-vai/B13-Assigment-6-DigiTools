import { use } from 'react';
import PremiumToolsCard from './PremiumToolsCard';
import Tab from '../TabSection/Tab.jsx';
import CartBody from '../CartSection/CartBody.jsx';

const PremiumTools = ({ resData, ActiveTab, setActiveTab, Carts, setCarts, AddProduct, setAddProduct }) => {

    const cardResponce = use(resData)
    const Cards = cardResponce;

    return (
        <div className='max-w-7xl mx-auto bg-[#F9FAFC] px-4 py-10 md:px-8 md:py-16 lg:py-20 space-y-10 md:space-y-14'>
            <div className='text-center max-w-2xl mx-auto space-y-3'>
                <h2 className='font-extrabold text-3xl md:text-4xl lg:text-5xl text-gray-900'>
                    Premium Digital Tools
                </h2>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed px-2">
                    Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
                </p>
            </div>

            <div className="flex justify-center">
                <Tab ActiveTab={ActiveTab} setActiveTab={setActiveTab} Carts={Carts} AddProduct={AddProduct} />
            </div>

            {ActiveTab === "Product_Tab" && (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
                    {
                        Cards.map(card => (<PremiumToolsCard key={card.id} card={card} Carts={Carts} setCarts={setCarts} />))
                    }
                </div>
            )}

            {ActiveTab === "Not_Product_Tab" && (
                <div className="w-full transition-all duration-300">
                    <CartBody Carts={Carts} setCarts={setCarts} setActiveTab={setActiveTab} setAddProduct={setAddProduct} AddProduct={AddProduct} />
                </div>
            )}

        </div>
    );
};

export default PremiumTools;