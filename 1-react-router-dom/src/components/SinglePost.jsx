import { Link, useParams } from "react-router-dom";

const mocks = [
  {
    id: 1,
    slug: "first-post",
    title: "First Post",
    content: "This is the first post.",
  },
  {
    id: 2,
    slug: "second-post",
    title: "Second Post",
    content: "This is the second post.",
  },
];

const SinglePost = () => {
  const { slug } = useParams();
  console.log(typeof slug);
  const data = mocks.find((post) => Number(post.id) === Number(slug));

  if (!data) {
    return (
      <div>
        <h4>Post not found</h4>
        <Link to="/">Go back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <div key={data.id}>
        <h1>{data.title}</h1>
        <p>{data.content}</p>
      </div>
    </div>
  );
};

export default SinglePost;
