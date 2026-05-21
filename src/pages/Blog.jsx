import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import './Blog.css';

export default function Blog() {
  return (
    <main className="page-main blog-page">
      <div className="container">
        <h1 className="blog-page-title">Ours Blogs</h1>

        <div className="blog-list">
          {blogs.map((blog) => (
            <article key={blog.id} className="blog-list-item">
              <img src={blog.image} alt="" />
              <div className="blog-list-content">
                <h2>{blog.title}</h2>
                <p>{blog.excerpt}</p>
                <Link to={`/blog/${blog.slug}`} className="read-more">
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
