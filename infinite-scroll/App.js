import React, { useState, useEffect, useRef } from "react";

const API_URL = "https://frontend-test-api.vercel.app/api/v1/items";
const FALLBACK_URL = "https://jsonplaceholder.typicode.com/posts";
const LIMIT = 10;

const App = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const fetchItems = async () => {
      if (loadingRef.current || !hasMore) return;

      loadingRef.current = true;
      setLoading(true);

      try {
        let data;

        try {
          const response = await fetch(
            `${API_URL}?page=${page}&limit=${LIMIT}`
          );
          if (!response.ok) throw new Error("Primary API unavailable");
          const json = await response.json();
          data = Array.isArray(json) ? json : json.items || json.data || [];
        } catch {
          const response = await fetch(
            `${FALLBACK_URL}?_page=${page}&_limit=${LIMIT}`
          );
          if (!response.ok) throw new Error("Failed to fetch items");
          data = await response.json();
        }

        if (cancelled) return;

        if (!data.length) {
          setHasMore(false);
        } else {
          setItems((prev) => [...prev, ...data]);
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) setHasMore(false);
      } finally {
        loadingRef.current = false;
        if (!cancelled) setLoading(false);
      }
    };

    fetchItems();

    return () => {
      cancelled = true;
    };
  }, [page, hasMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
          setPage((prev) => prev + 1);
        }
      },
      { root: null, rootMargin: "100px", threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, items.length]);

  return (
    <div className="App">
      <ul>
        {items.map((item) => (
          <li key={item.id} className="item-container">
            <strong>{item.title || `Item ${item.id}`}</strong>
            {item.body && <p>{item.body}</p>}
          </li>
        ))}
      </ul>

      <div ref={sentinelRef} />
      {loading && <p>Loading more items...</p>}
      {!hasMore && items.length > 0 && <p>No more items.</p>}
    </div>
  );
};

export default App;
