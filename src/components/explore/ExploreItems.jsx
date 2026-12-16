import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [visibleItems, setVisibleItems] = useState(8);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
        );
        setItems(response.data);
      } catch (error) {
        setItems([]);
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, []);

  const filteredItems = [...items].sort((a, b) => {
    if (filter === "price_low_to_high") {
      return a.price - b.price;
    }
    if (filter === "price_high_to_low") {
      return b.price - a.price;
    }
    if (filter === "likes_high_to_low") {
      return b.likes - a.likes;
    }
    return 0;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getCountdown = (expiryDate) => {
    if (!expiryDate) {
      return "";
    }

    const distance = new Date(expiryDate).getTime() - currentTime;

    if (!Number.isFinite(distance)) {
      return "";
    }
    if (distance <= 0) {
      return "Expired";
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const loadMore = () => {
    setVisibleItems((prev) => Math.min(prev + 4, 16));
  };

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading
        ? Array.from({ length: 8 }).map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block" }}
            >
              <div className="nft__item">
                <div className="skeleton skeleton__author"></div>

                <div className="skeleton skeleton__countdown"></div>

                <div className="skeleton skeleton__image"></div>

                <div className="nft__item_info">
                  <div className="skeleton skeleton__title"></div>
                  <div className="skeleton skeleton__price"></div>
                  <div className="skeleton skeleton__likes"></div>
                </div>
              </div>
            </div>
          ))
        : filteredItems.slice(0, visibleItems).map((item) => (
            <div
              key={item.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link
                    to={`/author/${item.authorId}`}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                  >
                    <img className="lazy" src={item.authorImage} alt="" />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                {item.expiryDate && (
                  <div className="de_countdown">
                    {getCountdown(item.expiryDate)}
                  </div>
                )}

                <div className="nft__item_wrap">
                  <div className="nft__item_extra">
                    <div className="nft__item_buttons">
                      <button>Buy Now</button>
                      <div className="nft__item_share">
                        <h4>Share</h4>

                        <button
                          type="button"
                          aria-label="Share on Facebook"
                          disabled
                        >
                          <i className="fa fa-facebook fa-lg"></i>
                        </button>

                        <button
                          type="button"
                          aria-label="Share on Twitter"
                          disabled
                        >
                          <i className="fa fa-twitter fa-lg"></i>
                        </button>

                        <button
                          type="button"
                          aria-label="Share by email"
                          disabled
                        >
                          <i className="fa fa-envelope fa-lg"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <Link to={`/item-details/${item.nftId}`}>
                    <img
                      src={item.nftImage}
                      className="lazy nft__item_preview"
                      alt=""
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${item.nftId}`}>
                    <h4>{item.title}</h4>
                  </Link>
                  <div className="nft__item_price">{item.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
      {visibleItems < Math.min(filteredItems.length, 16) && (
        <div className="col-md-12 text-center">
          <button
            id="loadmore"
            className="btn-main lead"
            onClick={loadMore}
            type="button"
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
