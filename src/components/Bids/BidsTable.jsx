
import BidsItem from './BidsItem'

function BidsTable({ fetchData, handleBidEvent, favItems }) {
    return (
        <div>
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Items</th>
                            <th>Current Bid</th>
                            <th>Time Left</th>
                            <th>Bid Now</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            fetchData.map(productItem => <BidsItem key={productItem.id} productItem={productItem} handleBidEvent={handleBidEvent} favItems={favItems}></BidsItem>)
                        }


                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default BidsTable