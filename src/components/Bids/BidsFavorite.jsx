import { CiHeart } from "react-icons/ci";
import FavoriteItem from "./FavoriteItem";
import NoFavoriteItem from "./NoFavoriteItem";


function BidsFavorite({ favItems, handleRemoveItem }) {
    // Total Amount
    const totalPrices = favItems.map(item => item.currentBidPrice).reduce((acc, item) => acc + item, 0)

    return (
        <div className="w-full  border border-gray-200 rounded-[28px] bg-white text-[#0E2954]">
            {/* Header */}
            <div className="flex items-center gap-2.5 p-6 border-b border-gray-100 justify-center">
                <CiHeart className="text-2xl" />
                <h2 className="text-2xl font-semibold">Favorite Items</h2>
            </div>

            {/* Body: Item List */}
            <div className="">
                {
                    favItems.length !== 0 ? favItems.map(favItem => <FavoriteItem key={favItem.id} handleRemoveItem={handleRemoveItem} favItem={favItem}></FavoriteItem>) : <NoFavoriteItem></NoFavoriteItem>
                }
                <div className="mb-6"></div>
            </div>

            {/* Footer: Total */}
            <div className="p-6 bg-[#F8FAFC] rounded-b-[28px]">
                <div className="flex justify-between items-baseline gap-4">
                    <span className="text-lg font-medium text-[#4A5568]">Total bids Amount</span>
                    <span className="text-lg font-bold">$ {Math.floor(totalPrices)}</span>
                </div>
            </div>
        </div>
    )
}

export default BidsFavorite