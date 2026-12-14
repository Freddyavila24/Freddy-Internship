import React, { useEffect, useState } from "react";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import axios from "axios";
import { useParams } from "react-router-dom";

const Author = () => {
  const { id } = useParams ();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [following, setFollowing] = useState(false);
  const [copied, setCopied] = useState(false);
  // Fetch Author API
 useEffect(() => {
  let isMounted = true;

  setLoading(true);
  setError(null);
  setAuthor(null);

  async function fetchAuthor() {
    try {
      console.log("Author ID:", id);

      const response = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${id}`
      );

      console.log("API Status:", response.status);
      console.log("Author API:", response.data);
      console.log("NFT Collection:", response.data?.nftCollection);

      if (isMounted) {
        setAuthor(response.data);
      }
    } catch (error) {
      console.error("API Error:", error);

      if (isMounted) {
        setError("Failed to load author information.");
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  }

  fetchAuthor();

  return () => {
    isMounted = false;
  };
}, [id]);

  // Follow and unfollow author
  const handleFollow = () => {
    setFollowing((prev) => !prev);
  };

  // Dynamic follower count
  const followers = Number(author?.followers ?? 0) + (following ? 1 : 0);

  // Copy wallet address
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(author.address);
      setCopied(true);
    } catch (error) {
      setCopied(false);
      alert("Failed to copy wallet address.");
    }
  };

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                {loading ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <div className="skeleton author__skeleton--avatar"></div>

                        <div className="profile_name">
                          <div className="skeleton author__skeleton--name"></div>
                          <div className="skeleton author__skeleton--username"></div>
                          <div className="skeleton author__skeleton--wallet"></div>
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="skeleton author__skeleton--followers"></div>
                        <div className="skeleton author__skeleton--button"></div>
                      </div>
                    </div>
                  </div>
                ) : error ? (
                  <p>{error}</p>
                ) : author ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <img src={author.authorImage} alt={author.authorName} />

                        <i className="fa fa-check"></i>

                        <div className="profile_name">
                          <h4>
                            {author.authorName}

                            <span className="profile_username">
                              @{author.tag}
                            </span>

                            <span id="wallet" className="profile_wallet">
                              {author.address}
                            </span>

                            <button
                              id="btn_copy"
                              title="Copy Text"
                              onClick={handleCopy}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {followers} followers
                        </div>

                        <button
                          className="btn-main"
                          onClick={handleFollow}
                          aria-pressed={following}
                        >
                          {following ? "Following" : "Follow"}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>Author not found.</p>
                )}
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems
                    items={author?.nftCollection ?? []}
                    author={author}
                    loading={loading}
                    error={error}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;