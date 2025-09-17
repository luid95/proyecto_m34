import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <article className="card">
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <Link to={`/posts/${post.id}`}>Ver más</Link>
    </article>
  );
}
