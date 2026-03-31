import React from 'react';
import PriceCard from './Price-Card';

const PricingSection = () => {
    return (
        <div className='space-y-4 p-5 md:p-10 lg:p-16 bg-[#ebecee] max-w-7xl mx-auto'>
            <div className=' items-center text-center'>
                <h2 className='font-bold text-3xl'>Simple, Transparent Pricing</h2>
                <p className=''>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
            </div>
            <PriceCard />
        </div>
    );
};

export default PricingSection;