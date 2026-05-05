import mainLogo from "../../assets/AuctionGallery.svg";
function Footer() {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-white text-dark-content py-20">
                <div className="">
                    <aside className="mb-3">
                        <a href="">
                            <img src={mainLogo} alt="Footer logo" className="mb-2" />
                        </a>
                        <div className="flex items-center justify-center gap-3">
                            <span className="text-black block text-xl">Bid.</span>
                            <span className="text-black block text-xl">Win.</span>
                            <span className="text-black block text-xl">Own.</span>
                        </div>

                    </aside>
                    <nav >
                        <div className="grid grid-flow-col gap-4 mb-3">
                            <a className="block text-lg ">
                                Home
                            </a>
                            <a className="block text-lg ">
                                Auctions
                            </a>
                            <a className="block text-lg ">
                                Categories
                            </a>
                            <a className="block text-lg ">
                                How to works
                            </a>
                        </div>
                    </nav>
                    <div className="text-center">
                        <p>© {new Date().getFullYear()} - AuctionHub. All rights reserved.</p>
                    </div>

                </div>
            </footer>
        </div>
    )
}

export default Footer