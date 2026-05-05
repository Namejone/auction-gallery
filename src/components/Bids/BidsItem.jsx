import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";

function BidsItem({ productItem, handleBidEvent, favItems }) {
    const { image, title, timeLeft, currentBidPrice, id } = productItem;

    const isClicked = favItems.map(item => item.id).includes(id)

    return (
        <tr className={`bg-white hover:bg-gray-50 transition-colors border-b border-gray-100 ${isClicked ? "cursor-not-allowed" : 'cursor-pointer'}`}>

            <td className="p-3 flex flex-wrap md:flex-nowrap gap-2 items-center">
                <div className="avatar">
                    <div className="w-20 h-20 rounded-lg overflow-hidden">
                        <img
                            src={image}
                            alt="Product"
                            className="object-cover"
                        />
                    </div>
                </div>
                <div className="p-4">
                    <h2 className="text-[#0E2954] text-base font-semibold leading-snug max-w-xs">
                        {title}
                    </h2>
                </div>
            </td>


            <td className="p-3 text-[#0E2954] text-base font-medium">
                {Math.round(currentBidPrice)} ৳
            </td>

            <td className="p-3 text-[#0E2954] text-base">
                {timeLeft}
            </td>

            <td className="p-3 text-right">
                <button onClick={() => handleBidEvent(id)} disabled={isClicked} className="btn btn-ghost btn-circle text-2xl text-[#0E2954]  hover:bg-red-50 hover:text-red-500 transition-all">
                    {
                        isClicked ? <FaHeart /> : <CiHeart strokeWidth={1} />
                    }

                </button>
            </td>
        </tr>
    )
}

export default BidsItem