'use client';
import { useEffect, useState } from 'react';

export default function useCachedProduct(id, serverProduct) {
  const [product, setProduct] = useState(serverProduct);

  useEffect(() => {
    if (!id) return;

    const key = `product:${id}`;
    const now = Date.now();

    try {
      const cachedRaw = localStorage.getItem(key);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        const isFresh = now - cached.ts < 5 * 60 * 1000; // 5 mins
        if (isFresh) {
          setProduct(cached.data);
          return; // skip fetch
        }
      }
    } catch {}

    // if no fresh cache, use SSR data and refresh the cache
    if (serverProduct) {
      localStorage.setItem(key, JSON.stringify({ ts: now, data: serverProduct }));
      setProduct(serverProduct);
    } else {
      // If you prefer: fetch(`/api/products/${id}`).then(...)
    }
  }, [id, serverProduct]);

  return product;
}
