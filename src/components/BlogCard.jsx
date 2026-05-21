import { Link } from 'react-router-dom';
import './BlogCard.css';

export default function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <img src={blog.image} alt="" className="blog-card-img" />
      <div className="blog-card-body">
        <h3>{blog.title}</h3>
        <p>{blog.excerpt}</p>
        <Link to={`/blog/${blog.slug}`} className="read-more">
          Read More →
        </Link>
      </div>
    </article>
  );
}
