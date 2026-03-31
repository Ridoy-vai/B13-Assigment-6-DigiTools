import React from 'react';

const Navbar = ({ Carts }) => {
    return (
        <div className="navbar bg-base-100 shadow-sm max-w-7xl mx-auto">
            <div className="navbar-start">
                <a className=" text-4xl text-[#4F39F6] font-bold">DigiTools</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><a>Products</a></li>
                    <li><a>Features</a></li>
                    <li><a>Pricing</a></li>
                    <li><a>Testimonials</a></li>
                    <li><a>FAQ</a></li>
                </ul>
            </div>
            <div className="navbar-end space-x-4">
                <div className="indicator">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
                    {
                        Carts.length > 0 && <span className="badge badge-sm indicator-item bg-[red] font-bold">{Carts.length}</span>
                    }
                </div>
                <div>
                    <p className='text-1xl'><a href="#">Login</a></p>
                </div>
                <span><a className="btn rounded-full bg-[hsl(247,91%,59%)] text-white">Get Started</a></span>
            </div>
        </div>
    );
};

export default Navbar;