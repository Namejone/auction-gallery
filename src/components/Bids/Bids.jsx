import { useEffect, useState } from "react"
import BidsFavorite from "./BidsFavorite"
import BidsTable from "./BidsTable"
import { toast } from 'react-toastify';

function Bids() {


    // Fetch Data From Database
    const [fetchData, setFetchData] = useState([])
    useEffect(() => {
        fetch("products.json").then(res => res.json()).then(data => setFetchData(data));
    }, [])

    // Favorite Bids items state
    const [favItems, setFavItems] = useState([])

    // Fevorite Button Click Event.
    const handleBidEvent = (id) => {
        favItemsAdd(id);
        toast.success("Item Add in Favorite!");
    }
    // Set Favorite Items in State
    function favItemsAdd(id) {
        const favoriteItems = fetchData.find(item => item.id === id)
        const newFavItems = [...favItems, favoriteItems]
        setFavItems(newFavItems)


    }

    // Remove item from favorite
    const handleRemoveItem = (id) => {
        const rmFavoriteItems = favItems.filter(item => item.id !== id)
        setFavItems(rmFavoriteItems)
        toast.warn("Item removed from Favorite!");
    }


    return (
        <div>
            <div className="bg-[#EBF0F5] py-8 lg:py-10 xl:py-30">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h2 className="font-medium text-[#0E2954] text-[32px] mb-2">Active Auctions</h2>
                        <p className="text-lg">Discover and bid on extraordinary items</p>
                    </div>
                    <div className="flex flex-wrap -m-4">
                        <div className="px-4 w-full lg:w-8/12">
                            <BidsTable fetchData={fetchData} handleBidEvent={handleBidEvent} favItems={favItems}></BidsTable>
                        </div>
                        <div className="px-4 w-full lg:w-4/12" >
                            <BidsFavorite favItems={favItems} handleRemoveItem={handleRemoveItem} ></BidsFavorite>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Bids