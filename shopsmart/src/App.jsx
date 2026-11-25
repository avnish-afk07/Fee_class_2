import { useState, useEffect, lazy, Suspense } from "react";
import { useCart } from "./context/CartContext";
import useDebounce from "./hooks/useDebounce";
import ProductCard from "./components/ProductCard";
import "./App.css";

// Lazy-loaded components: each is split into its own chunk and
// only downloaded the first time it is actually rendered.
const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Cart = lazy(() => import("./components/Cart"));

const LIMIT = 10;

function App() {
  const { count } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    let ignore = false;

    const params = new URLSearchParams({
      limit: LIMIT,
      skip: (page - 1) * LIMIT,
    });

    if (sort) {
      const [sortBy, order] = sort.split("-");
      params.append("sortBy", sortBy);
      params.append("order", order);
    }

    let path = "/products";
    if (debouncedSearch) {
      path = "/products/search";
      params.append("q", debouncedSearch);
    } else if (category) {
      path = "/products/category/" + category;
    }

    setLoading(true);
    setError("");

    fetch("https://dummyjson.com" + path + "?" + params.toString())
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return;
        setProducts(data.products);
        setTotal(data.total);
        setLoading(false);
      })
      .catch(() => {
        if (ignore) return;
        setError("Something went wrong");
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [page, debouncedSearch, category, sort]);

  const totalPages = Math.ceil(total / LIMIT);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCategory("");
    setPage(1);
  };

  const handleCategory = (e) => {
    setCategory(e.target.value);
    setSearch("");
    setPage(1);
  };

  const handleSort = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const goHome = () => {
    setSelectedId(null);
    setShowCart(false);
  };

  let content;

  if (showCart) {
    content = (
      <Suspense fallback={<p className="message">Loading cart...</p>}>
        <Cart onBack={() => setShowCart(false)} />
      </Suspense>
    );
  } else if (selectedId) {
    content = (
      <Suspense fallback={<p className="message">Loading product...</p>}>
        <ProductDetails id={selectedId} onBack={() => setSelectedId(null)} />
      </Suspense>
    );
  } else {
    content = (
      <>
        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
          />
          <select value={category} onChange={handleCategory}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select value={sort} onChange={handleSort}>
            <option value="">Sort By</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="rating-asc">Rating: Low to High</option>
          </select>
        </div>

        {loading && <p className="message">Loading...</p>}
        {error && <p className="message">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="message">No products found</p>
        )}

        {!loading && (
          <div className="grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={setSelectedId}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="app">
      <header>
        <h1 onClick={goHome}>shopSmart</h1>
        <button onClick={() => setShowCart(true)}>Cart ({count})</button>
      </header>
      <main>{content}</main>
    </div>
  );
}

export default App;