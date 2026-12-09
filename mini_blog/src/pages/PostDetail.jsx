import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";

function PostDetail() {
  const { id } = useParams();

  const {
    data: post,
    loading,
    error
  } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (loading) {
    return <p>Chargement de l'article...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

export default PostDetail;