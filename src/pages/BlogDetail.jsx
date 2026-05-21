import { Link, useParams } from 'react-router-dom';
import { getBlogBySlug } from '../data/blogs';
import './BlogDetail.css';

export default function BlogDetail() {
  const { slug } = useParams();
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return (
      <main className="page-main container not-found-page">
        <h1>Blog not found</h1>
        <Link to="/blog" className="btn btn-primary">Back to Blogs</Link>
      </main>
    );
  }

  return (
    <main className="page-main blog-detail-page">
      <article className="container blog-detail">
        <Link to="/blog" className="back-link">← Back to Blogs</Link>
        <div className="blog-detail-hero-wrap">
          <img src={blog.image} alt={blog.title} className="blog-detail-hero" />
        </div>
        <h1>{blog.title}</h1>
        <div className="blog-detail-content">
          {(blog.content || blog.excerpt).split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="blog-detail-cta">
          <Link to="/chat-with-astrologer" className="btn btn-primary">
            Chat With Astrologer
          </Link>
        </div>
      </article>
    </main>
  );
}
