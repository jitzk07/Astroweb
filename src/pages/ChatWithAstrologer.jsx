import { useMemo, useState } from 'react';
import AstrologerCard from '../components/AstrologerCard';
import { astrologers, categories } from '../data/astrologers';
import './ChatWithAstrologer.css';

const PAGE_SIZE = 8;

export default function ChatWithAstrologer() {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    let list = [...astrologers];
    if (category !== 'All') {
      list = list.filter((a) => a.categories.includes(category));
    }
    if (sort === 'exp-low') list.sort((a, b) => a.experience - b.experience);
    if (sort === 'exp-high') list.sort((a, b) => b.experience - a.experience);
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, sort]);

  const displayed = filtered.slice(0, visible);

  const clearFilters = () => {
    setCategory('All');
    setSort('');
  };

  return (
    <main className="page-main chat-page">
      <div className="container">
        <div className="page-header chat-page-header">
          <h1>Chat With Astrologer</h1>
          <p>Sort, filter and connect with verified online astrologers</p>
        </div>

        <div className="filters-bar">
          <div className="sort-filter">
            <label htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Filter</option>
              <option value="exp-low">Low Experience</option>
              <option value="exp-high">High Experience</option>
              <option value="price-low">Lowest Price</option>
              <option value="price-high">Highest Price</option>
            </select>
          </div>

          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-tab ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <button type="button" className="clear-btn" onClick={clearFilters}>
            Clear
          </button>
        </div>

        <div className="astro-list">
          {displayed.map((a) => (
            <AstrologerCard key={a.id} astrologer={a} />
          ))}
        </div>

        {visible < filtered.length && (
          <div className="load-more-wrap">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
            >
              Load More
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <p className="no-results">No astrologers match your filters.</p>
        )}
      </div>
    </main>
  );
}
