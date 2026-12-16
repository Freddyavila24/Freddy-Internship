import React from "react";
import { Link, useParams } from "react-router-dom";

const AuthorItems = ({ items = [], author, loading, error }) => {
  const { id } = useParams();

  // Skeleton loading state
  if (loading) {
    return (
      <div className="de_tab_content author-items">
        <div className="tab-1">
          <div className="row">
            {new Array(8).fill(0).map((_, index) => (
              <div className="col-lg-3 col-md-6 col-sm-6 col-12" key={index}>
                <div className="nft__item author-skeleton-card">
                  {/* Author profile skeleton */}
                  <div className="skeleton author-item__skeleton--avatar"></div>

                  {/* NFT image skeleton */}
                  <div className="skeleton author-item__skeleton--image"></div>

                  <div className="nft__item_info">
                    {/* NFT title skeleton */}
                    <div className="skeleton author-item__skeleton--title"></div>

                    {/* NFT price and likes skeleton */}
                    <div className="author-skeleton-bottom">
                      <div className="skeleton author-item__skeleton--price"></div>
                      <div className="skeleton author-item__skeleton--likes"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error handling
  if (error) {
    return <p>{error}</p>;
  }

  // Empty collection
  if (!Array.isArray(items) || items.length === 0) {
    return <p>No NFTs found for this author.</p>;
  }

  // Display author NFT collection
  return (
    <div className="de_tab_content author-items">
      <div className="tab-1">
        <div className="row">
          {items.map((item) => {
            const nftId = item.nftId ?? item.id;

            return (
              <div className="col-lg-3 col-md-6 col-sm-6 col-12" key={nftId}>
                <div className="nft__item" data-aos="fade-up">
                  <div className="author_list_pp">
                    <Link to={`/author/${id}`}>
                      <img
                        className="lazy"
                        src={author?.authorImage}
                        alt={author?.authorName}
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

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

                    <Link to={`/item-details/${nftId}`}>
                      <img
                        src={item.nftImage}
                        className="lazy nft__item_preview"
                        alt={item.title}
                      />
                    </Link>
                  </div>

                  <div className="nft__item_info">
                    <Link to={`/item-details/${nftId}`}>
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
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
