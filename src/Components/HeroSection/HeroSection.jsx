import React from 'react';
import playimage from '../../assets/images/Play.png'
import Surcleimage from '../../assets/images/SurcleImage.png'

const HeroSection = () => {
    return (
        <div className="hero bg-base-200  max-w-7xl mx-auto px-4 py-10 md:py-20">
            <div className="hero-content flex-col lg:flex-row-reverse justify-between w-full gap-10 lg:gap-20">
                <img
                    src="https://i.ibb.co.com/tpbwszx5/banner.png"
                    className="w-full max-w-[320px] md:max-w-sm rounded-lg shadow-2xl"
                    alt="Banner"
                />

                <div className="text-center lg:text-left">
                    <p className="mx-auto lg:mx-0 p-2 px-3 max-w-fit bg-[#E1E7FF] text-[#4F39F6] flex items-center gap-2 rounded-full text-sm">
                        <span>
                            <img src={Surcleimage} alt="Surcle Icon" className="w-4 h-4" />
                        </span>
                        New: AI-Powered Tools Available
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
                        Supercharge Your Digital Workflow
                    </h1>

                    <p className="py-6 text-gray-600 max-w-lg mx-auto lg:mx-0">
                        Access premium AI tools, design assets, templates, and productivity
                        software—all in one place. Start creating faster today.
                    </p>

                    <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start'>
                        <button className="btn btn-primary rounded-full px-8">Explore Products</button>
                        <button className="btn btn-ghost border border-gray-300 rounded-full flex items-center gap-2 px-6">
                            <span><img src={playimage} alt="Play icon" className="w-6 h-6" /></span>
                            Watch Demo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;