import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const ItemDetails = () => {
  const { id } = useParams();
  const [itemDetails, setItemDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchItemDetails() {
      try {
        const response = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails?nftId=${id}`,
        );
        console.log("Full Response", response);
        console.log("APi Data", response.data);

        setItemDetails(response.data);
      } catch (error) {
        setError("Fail to fetch Nft");
      } finally {
        setLoading(false);
      }
    }
    fetchItemDetails();
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Skeleton loading state
  if (loading) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <section className="mt90 sm-mt-0">
            <div className="container">
              <div className="row">
                {/* NFT Image Skeleton */}
                <div className="col-md-6">
                  <div className="skeleton skeleton-details-image"></div>
                </div>

                <div className="col-md-6">
                  <div className="item_info">
                    {/* Title Skeleton */}
                    <div className="skeleton skeleton-details-title"></div>

                    {/* Views and Likes Skeleton */}
                    <div className="item_info_counts">
                      <div className="skeleton skeleton-details-count"></div>
                      <div className="skeleton skeleton-details-count"></div>
                    </div>

                    {/* Description Skeleton */}
                    <div className="skeleton skeleton-details-text"></div>
                    <div className="skeleton skeleton-details-text"></div>
                    <div className="skeleton skeleton-details-text-short"></div>

                    {/* Owner Skeleton */}
                    <h6>Owner</h6>
                    <div className="skeleton-details-author">
                      <div className="skeleton skeleton-details-avatar"></div>
                      <div className="skeleton skeleton-details-name"></div>
                    </div>

                    {/* Creator Skeleton */}
                    <h6>Creator</h6>
                    <div className="skeleton-details-author">
                      <div className="skeleton skeleton-details-avatar"></div>
                      <div className="skeleton skeleton-details-name"></div>
                    </div>

                    {/* Price Skeleton */}
                    <h6>Price</h6>
                    <div className="skeleton skeleton-details-price"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!itemDetails) {
    return <div>NFT not found.</div>;
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={itemDetails.nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt={itemDetails.title}
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>
                    {itemDetails.title} #{itemDetails.tag}
                  </h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {itemDetails.views}
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {itemDetails.likes}
                    </div>
                  </div>
                  <p>{itemDetails.description}</p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${itemDetails.ownerId}`}>
                            <img
                              className="lazy"
                              src={itemDetails.ownerImage}
                              alt={itemDetails.ownerName}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${itemDetails.ownerId}`}>
                            {itemDetails.ownerName}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${itemDetails.creatorId}`}>
                            <img
                              className="lazy"
                              src={itemDetails.creatorImage}
                              alt={itemDetails.creatorName}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${itemDetails.ownerId}`}>
                            {itemDetails.creatorName}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      <span>{itemDetails.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
