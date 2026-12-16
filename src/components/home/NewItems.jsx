import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Fetch New Items API
  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
        );

        console.log("First NFT:", response.data[0]);
        setItems(response.data);
      } catch (error) {
        setError("Failed to load new items.");
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, []);

  // Update countdown every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate remaining time
  const getCountdown = (expiryDate) => {
    if (expiryDate == null) {
      return "No expiration";
    }

    const endTime = new Date(expiryDate).getTime();
    const difference = endTime - currentTime;

    if (Number.isNaN(endTime)) {
      return "Invalid date";
    }

    if (difference <= 0) {
      return "Expired";
    }

    const hours = Math.floor(difference / (1000 * 60 * 60));

    const minutes = Math.floor((difference / (1000 * 60)) % 60);

    const seconds = Math.floor((difference / 1000) % 60);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // Responsive carousel settings
  const settings = {
    dots: false,
    infinite: !loading && items.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: !loading,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          {/* Section Title */}
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          {/* New Items Carousel */}
          <div className="col-lg-12" aria-busy={loading}>
            {error ? (
              <p className="text-center" role="alert">
                {error}
              </p>
            ) : !loading && items.length === 0 ? (
              <p className="text-center">No items available.</p>
            ) : (
              <Slider {...settings}>
                {loading
                  ? new Array(4).fill(0).map((_, index) => (
                      // Skeleton Loading Cards
                      <div
                        className="new-item__slide"
                        key={`skeleton-${index}`}
                        aria-hidden="true"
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
                  : items.map((item) => (
                      // Dynamic NFT Cards
                      <div className="new-item__slide" key={item.id}>
                        <div className="nft__item">
                          {/* Author Image */}
                          <div className="author_list_pp">
                            <Link
                              to={`/author/${item.authorId}`}
                              data-bs-toggle="tooltip"
                              data-bs-placement="top"
                              title="NFT Creator"
                            >
                              <img
                                className="lazy"
                                src={item.authorImage}
                                alt="NFT Creator"
                              />
                              <i className="fa fa-check"></i>
                            </Link>
                          </div>

                          {/* Countdown Timer */}
                          <div className="de_countdown">
                            {getCountdown(item.expiryDate)}
                          </div>

                          {/* NFT Image */}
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

                            {/* Dynamic NFT Link */}
                            <Link to={`/item-details/${item.nftId}`}>
                              <img
                                src={item.nftImage}
                                className="lazy nft__item_preview"
                                alt={item.title}
                              />
                            </Link>
                          </div>

                          {/* NFT Information */}
                          <div className="nft__item_info">
                            <Link to={`/item-details/${item.id}`}>
                              <h4>{item.title}</h4>
                            </Link>

                            <div className="nft__item_price">
                              {item.price} ETH
                            </div>

                            <div className="nft__item_like">
                              <i className="fa fa-heart"></i>
                              <span>{item.likes}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
              </Slider>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
