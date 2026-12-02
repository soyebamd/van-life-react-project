import { useParams, useLocation, Link } from "react-router";

import { useState, useEffect } from "react";

export default function VansDetails() {
  const { id } = useParams();

  const location = useLocation();

  console.log("getting state value", location.state);

  const [post, updatedPost] = useState({});

  useEffect(() => {
    fetch(`/api/vans/${id}`)
      .then((res) => res.json())
      .then((result) => updatedPost(result));
  }, [id]);

  // const postDetails = post.vans?.find((item) => {
  //   return item.id === id;
  // });

  // console.log(post);

  const postDetails = post.vans;

  const getSearch = location.state?.search || "";
  const getType = location.state?.type || "All Vans";

  if (!postDetails) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <Link to={`/vans${getSearch}`} className="back-button">
        &larr; <span>Back to {getType}</span>
      </Link>

      <article className="van-card">
        <img
          src={postDetails.imageUrl}
          alt={postDetails.name}
          className="van-image"
        />

        <div className="van-info">
          <span className="van-type">{postDetails.type}</span>

          <h1>{postDetails.name}</h1>

          <p className="van-price">
            ${postDetails.price} <span>/ day</span>
          </p>

          <p className="van-description">{postDetails.description}</p>

          <button type="button" className="rent-button">
            Rent this van
          </button>
        </div>
      </article>
    </>
  );
}
