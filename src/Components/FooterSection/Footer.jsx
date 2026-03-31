import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#101727] text-white pt-16 pb-8 px-6 max-w-7xl mx-auto">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 text-center md:text-left">
                <div className="lg:col-span-2">
                    <h1 className='font-extrabold text-4xl mb-4'>
                        <a href="#" className="hover:text-blue-400 transition-colors">DigiTools</a>
                    </h1>
                    <p className="text-gray-400 leading-relaxed max-w-sm mx-auto md:mx-0">
                        Premium digital tools for creators, professionals, and businesses.
                        Work smarter with our suite of powerful tools.
                    </p>
                </div>

                <nav className="flex flex-col gap-3">
                    <h6 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">Product</h6>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Features</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Pricing</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Templates</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Integrations</a>
                </nav>

                <nav className="flex flex-col gap-3">
                    <h6 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">Company</h6>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">About</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Blog</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Careers</a>
                    <a href='#' className="text-gray-400 hover:text-blue-400 transition-colors">Press</a>
                </nav>

                <nav className="flex flex-col gap-3">
                    <h6 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">Social</h6>
                    <div className="flex gap-5 justify-center md:justify-start">
                        <a href='https://web.facebook.com/md.sahariyar.ridoy' target='blank' className="text-gray-400 hover:text-blue-400 transition-all transform hover:scale-110">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                        </a>
                        <a href='https://web.facebook.com/md.sahariyar.ridoy' target='blank' className="text-gray-400 hover:text-red-500 transition-all transform hover:scale-110">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
                        </a>
                        <a href='https://web.facebook.com/md.sahariyar.ridoy' target='blank' className="text-gray-400 hover:text-blue-600 transition-all transform hover:scale-110">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path></svg>
                        </a>
                    </div>
                </nav>
            </div>

            <hr className='mt-12 mb-8 border-gray-800 max-w-7xl mx-auto' />

            <div className='max-w-7xl mx-auto flex flex-col px-7 md:flex-row justify-between items-center gap-6 text-sm text-gray-400'>
                <p>
                    &copy; {new Date().getFullYear()} <span className="text-white font-medium cursor-pointer"><a href="#">DigiTools</a></span>. All rights reserved.
                </p>
                <nav className="flex flex-wrap justify-center gap-6">
                    <a href='#' className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href='#' className="hover:text-white transition-colors">Terms of Service</a>
                    <a href='#' className="hover:text-white transition-colors">Cookies</a>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;