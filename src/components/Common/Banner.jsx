function Banner() {
  return (
    <>
      <div
        className="block hero place-items-start py-45"
        style={{
          backgroundImage:
            "url(https://i.ibb.co.com/pvgK9gNn/Banner-min.jpg)",
        }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="hero-content text-neutral-content items-start justify-start">
            <div className="max-w-xl">
              <h1 className="mb-5 text-5xl font-bold">Bid on Unique Items from Around the World</h1>
              <p className="mb-5 max-w-md">
                Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
              </p>
              <button className="btn btn-light rounded-4xl">Explore Auction</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Banner;
