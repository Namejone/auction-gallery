import { LiaTimesSolid } from "react-icons/lia";
function FavoriteItem({ favItem, handleRemoveItem }) {
    const { id, image, title, bidsCount, currentBidPrice } = favItem;

    return (
        <div className="flex gap-4 items-start p-4 border-b  border-gray-100">
            {/* Image */}
            <div className="avatar">
                <div className="w-16 h-16 rounded-lg overflow-hidden">
                    <img
                        src={image}
                        alt="Guitar"
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Details & Price */}
            <div className="flex-1">
                <h3 className="text-sm font-medium leading-snug">
                    {title}
                </h3>
                <div className="flex items-baseline gap-5 mt-2">
                    <span className="text-xs font-semibold">{currentBidPrice} ৳</span>
                    <span className="text-xs text-[#2E7D32]">Bids: {bidsCount}</span>
                </div>
            </div>

            {/* Remove Icon */}
            <button className="btn btn-circle text-base w-6 h-6 bg-red-200 hover:bg-red-300" onClick={() => handleRemoveItem(id)}>
                <LiaTimesSolid />
            </button>
        </div>
    )
}

export default FavoriteItem