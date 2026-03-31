import React from 'react';
import StepsCard from './StepsCard';

const Steps = () => {
    return (
        <div className='text-center space-y-5 p-5 bg-[#F9FAFC] lg:p-16 md:p-8 max-w-7xl mx-auto'>
            <div className=' items-center text-center mt-3'>
                <h2 className='font-bold text-3xl'>Get Started in 3 Steps</h2>
                <p className=''>Start using premium digital tools in minutes, not hours.</p>
            </div>
            <StepsCard />
        </div>
    );
};

export default Steps;