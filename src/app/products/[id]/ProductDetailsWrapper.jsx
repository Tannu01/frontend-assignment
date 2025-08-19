'use client';

import { useState, useContext, useEffect } from 'react';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
// import { CartContext } from '@/context/CartContext';
import useCartStore from '@/store/useCartStore';

export default function ProductDetailsWrapper({ product }) {
  // const { addToCart } = useContext(CartContext);
  const addToCart = useCartStore((state) => state.addToCart);
 const addRecentlyViewed = useCartStore((state) => state.addRecentlyViewed);

  //fix BUG 1: No default color selected
  // Default: select the first color
  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState('');
 const [availableSizes, setAvailableSizes] = useState(product.variants[0]?.sizes || []);
  //fix BUG 2: Always shows first variant's sizes regardless of selected color
  // const availableSizesForColor = product.variants[0]?.sizes || [];
  // ✅ Dynamically get sizes for selected color
  const availableSizesForColor =
    product.variants.find((variant) => variant.color === selectedColor)?.sizes || [];
  //fix BUG 6: Empty dependency array - won't reset when color changes
  // ✅ Reset size whenever color changes
  useEffect(() => {
     const variant = product.variants.find((v) => v.color === selectedColor);
    setAvailableSizes(variant?.sizes || []);
    setSelectedSize('');
  }, [selectedColor, product.variants]);

  useEffect(() => {
    if (product) addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  //fix BUG 5: Only checks size, not color
  // ✅ Check both color & size
  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert('Please select both color and size.');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}
