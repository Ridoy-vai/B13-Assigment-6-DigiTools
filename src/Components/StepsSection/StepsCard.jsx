import React from 'react';
import userimage from '../../assets/images/user.png'
import choiceimage from '../../assets/images/package.png'
import rocketimage from '../../assets/images/rocket.png'

const StepsCard = () => {
    return (
        <div className='max-w-7xl mx-auto px-4 py-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center'>

                <div className="card bg-base-100 w-full max-w-sm shadow-sm hover:shadow-md transition-shadow relative border border-gray-100">
                    <span className="badge rounded-full bg-[#4F39F6] text-white absolute top-4 right-4 p-4 border-none font-bold">01</span>
                    <figure className="px-10 pt-10">
                        <img
                            src={userimage}
                            alt="Create Account"
                            className="rounded-full bg-[#f0eafe] object-contain p-5 w-24 h-24" />
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title font-bold text-xl">Create Account</h2>
                        <p className="text-gray-600">Sign up for free in seconds. No credit card required to get started.</p>
                    </div>
                </div>

                <div className="card bg-base-100 w-full max-w-sm shadow-sm hover:shadow-md transition-shadow relative border border-gray-100">
                    <span className="badge rounded-full bg-[#4F39F6] text-white absolute top-4 right-4 p-4 border-none font-bold">02</span>
                    <figure className="px-10 pt-10">
                        <img
                            src={choiceimage}
                            alt="Choose Products"
                            className="rounded-full bg-[#f0eafe] object-contain p-5 w-24 h-24" />
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title font-bold text-xl">Choose Products</h2>
                        <p className="text-gray-600">Browse our catalog and select the tools that fit your needs.</p>
                    </div>
                </div>

                <div className="card bg-base-100 w-full max-w-sm shadow-sm hover:shadow-md transition-shadow relative border border-gray-100 md:col-span-2 lg:col-span-1">
                    <span className="badge rounded-full bg-[#4F39F6] text-white absolute top-4 right-4 p-4 border-none font-bold">03</span>
                    <figure className="px-10 pt-10">
                        <img
                            src={rocketimage}
                            alt="Start Creating"
                            className="rounded-full bg-[#f0eafe] object-contain p-5 w-24 h-24" />
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title font-bold text-xl">Start Creating</h2>
                        <p className="text-gray-600">Download and start using your premium tools immediately.</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StepsCard;