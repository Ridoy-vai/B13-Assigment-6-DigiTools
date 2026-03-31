import React from 'react';

const PriceCard = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4 md:p-10 max-w-7xl mx-auto items-stretch'>
            <div className="card w-full bg-base-100 shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="card-body flex flex-col">
                    <div className="space-y-3">
                        <h2 className="text-3xl font-bold">Starter</h2>
                        <p className="text-gray-500">Perfect for getting started</p>
                        <p><span className="text-3xl font-bold">${0}</span><span className="text-gray-500">/month</span></p>
                    </div>
                    <ul className="mt-6 flex flex-col gap-3 text-sm">
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Access to 10 free tools</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Basic templates</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Community support</span>
                        </li>
                    </ul>
                    <div className="mt-8">
                        <button className="btn btn-primary btn-block rounded-lg">Contact Sales</button>
                    </div>
                </div>
            </div>

            <div className="card w-full bg-[#4F39F6] text-white shadow-xl relative flex flex-col h-full">
                <div className="card-body flex flex-col ">
                    <span className="badge badge-warning absolute -top-3 left-1/2 transform -translate-x-1/2 p-3 font-bold border-none">Most Popular</span>
                    <div className="space-y-3">
                        <h2 className="text-3xl font-bold">Pro</h2>
                        <p className="opacity-90">Best for professionals</p>
                        <p><span className="text-3xl font-bold">${29}</span><span className="opacity-80">/month</span></p>
                    </div>
                    <ul className="mt-6 flex flex-col gap-3 text-sm">
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-green-300 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Access to all premium tools</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-green-300 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Unlimited templates</span>
                        </li>
                        <li className="flex items-start gap-2 text-green-100">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-green-300 mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Cloud sync & Advanced analytics</span>
                        </li>
                    </ul>
                    <div className="mt-8">
                        <button className="btn bg-white text-[#4F39F6] hover:bg-gray-100 border-none btn-block rounded-lg">Start Pro Trial</button>
                    </div>
                </div>
            </div>

            <div className="card w-full bg-base-100 shadow-sm border border-gray-100 flex flex-col h-full md:col-span-2 lg:col-span-1">
                <div className="card-body flex flex-col">
                    <div className="space-y-3">
                        <h2 className="text-3xl font-bold">Premium</h2>
                        <p className="text-gray-500">For teams and businesses</p>
                        <p><span className="text-3xl font-bold">${99}</span><span className="text-gray-500">/month</span></p>
                    </div>
                    <ul className="mt-6 flex flex-col gap-3 text-sm">
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Everything in Pro</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>Team collaboration & Custom branding</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-success mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>SLA & Dedicated support</span>
                        </li>
                    </ul>
                    <div className="mt-8">
                        <button className="btn btn-primary btn-block rounded-lg">Contact Sales</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default PriceCard;