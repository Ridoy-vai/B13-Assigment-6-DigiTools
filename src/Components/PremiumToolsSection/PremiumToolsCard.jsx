import { useState } from 'react';
import { toast } from 'react-toastify';

const PremiumToolsCard = ({ card, Carts, setCarts }) => {
    const [isSuscribed, setisSuscribed] = useState(false)
    function handleubscribe() {
        setisSuscribed(true)
        const IsAdd = Carts.find((item) => item.id === card.id)
        if (IsAdd) {
            toast.error("item already added");
            return;
        }
        setCarts([...Carts, card])
        toast.success(`✅ ${card.name} added to cart successfully!`)
    }

    return (
        <div className="card w-full h-full bg-base-100 shadow-sm border border-gray-100 relative">
            <div className="card-body p-6 md:p-8 flex flex-col justify-between h-full">

                <div>
                    {card.tag === 'popular' && <span className="badge badge-sm bg-[#E1E7FF] text-[#4F39F6] absolute top-4 right-4 p-3 font-semibold border-none">{card.tag}</span>}
                    {card.tag === 'best seller' && <span className="badge badge-sm bg-[#FEF3C6] text-[#BB4D00] absolute top-4 right-4 p-3 font-semibold border-none">{card.tag}</span>}
                    {card.tag === 'new' && <span className="badge badge-sm bg-[#DBFCE7] text-[#0A883E] absolute top-4 right-4 p-3 font-semibold border-none">{card.tag}</span>}

                    <div className="mb-4">
                        <img className='w-14 h-14 md:w-16 md:h-16 object-contain' src={card.image} alt="" />
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{card.name}</h2>
                        <p className="text-gray-500 text-sm md:text-base">{card.description}</p>
                        <p className="flex items-baseline gap-1">
                            <span className="text-2xl md:text-3xl font-bold text-gray-900">${card.price}</span>
                            <span className="text-gray-500 text-sm">/{card.period}</span>
                        </p>
                    </div>

                    <ul className="mt-6 flex flex-col gap-3 text-sm text-gray-600">
                        {card.features.map((feature, index) => (
                            <li key={index} className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-5 me-2 inline-block text-success shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-8">
                    <button
                        className={`btn btn-block rounded-xl border-none text-white transition-colors ${isSuscribed ? 'bg-green-600 hover:bg-green-700' : 'bg-[#4F39F6] hover:bg-[#3d29d1]'}`}
                        onClick={() => handleubscribe()}
                    >
                        {isSuscribed === false ? "Buy Now" : "Added to Cart"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PremiumToolsCard;