import useFetch from "../hooks/useFetch";
import { Link } from "react-router";


function Posts() {
    const {
        data: posts,
        loading,
        error
    } = useFetch("https://jsonplaceholder.typicode.com/posts");

    if (loading) {
        return <p>Chargement des articles...</p>;
    }

    if (error) {
        return <p>Erreur : {error}</p>;
    }

    return (
        <div>
            <h1>Nos articles</h1>

            <div>
                {posts.map((post) => (
                    <article key={post.id}>
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                        <Link to={`/posts/${post.id}`}>
                            Lire l'article
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}

export default Posts;