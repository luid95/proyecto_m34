import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchPostById } from "../features/posts/postsSlice";
import Spinner from "../components/Spinner";

export default function PostDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected, status } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [id, dispatch]);

  if (status === "loading") return <Spinner />;

  if (!selected) return <p>No se encontró el post</p>;

  return (
    <article>
      <h2>{selected.title}</h2>
      <p>{selected.body}</p>
    </article>
  );
}
