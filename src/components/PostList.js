import React from 'react';
import PostCard from './PostCard';

const PostList = ({ posts }) => {
  return (
    <div className="post-list">
      {posts.length > 0 ? (
        posts.map(post => <PostCard key={post.id} post={post} />)
      ) : (
        <p>No posts found.</p>
      )}
    </div>
  );
};

export default PostList;
