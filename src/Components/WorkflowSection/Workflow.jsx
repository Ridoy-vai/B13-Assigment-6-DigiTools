import React from 'react';

const Workflow = () => {
    return (
        <div className="hero max-w-7xl mx-auto bg-[#4F39F6] text-white md:p-20">
            <div className="hero-content text-center">
                <div className="max-w-2xl space-y-6">
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                        Ready to Transform Your Workflow?
                    </h1>

                    <p className="text-lg opacity-90">
                        Join thousands of professionals who are already using Digitools to work smarter. Start your free trial today.
                    </p>

                    <div className='flex flex-col sm:flex-row gap-4 md:gap-8 justify-center items-center py-4'>
                        <button className="btn bg-white text-[#4F39F6] hover:bg-gray-100 border-none rounded-full px-8 w-full sm:w-auto transition-all">
                            Explore Products
                        </button>
                        <button className="btn bg-transparent hover:bg-white hover:text-[#4F39F6] border-white text-white rounded-full px-8 w-full sm:w-auto transition-all">
                            View Pricing
                        </button>
                    </div>

                    <p className="text-sm opacity-80">
                        14-day free trial <span className="hidden sm:inline">•</span> <br className="sm:hidden" />
                        No credit card required <span className="hidden sm:inline">•</span> <br className="sm:hidden" />
                        Cancel anytime
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Workflow;