import React from 'react';

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} />
      <h3>{post.title}</h3>
      <small>{post.date}</small>
      <p>{post.description}</p>
    </div>
  );
};

export default PostCard;
