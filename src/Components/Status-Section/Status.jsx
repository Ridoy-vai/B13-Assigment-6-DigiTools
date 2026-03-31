import React from 'react';

const Status = () => {
    return (
        <div className='bg-[#4F39F6] w-full items-center text-center max-w-7xl mx-auto'>
            <div className="stats gap-8 text-white ">
                <div className="stat">
                    <div className="stat-value">50K+</div>
                    <div className="stat-title text-white">Active Users</div>
                </div>

                <div className="stat">
                    <div className="stat-value">200+</div>
                    <div className="stat-title text-white">Premium Tools</div>
                </div>

                <div className="stat">
                    <div className="stat-value">4.9</div>
                    <div className="stat-title text-white">Rating</div>
                </div>
            </div>
        </div>
    );
};

export default Status;