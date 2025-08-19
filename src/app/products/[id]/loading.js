// app/products/[id]/loading.js
export default function Loading() {
  return (
    <div className="flex justify-center items-center h-64">
      <p className="text-gray-500 text-xl animate-pulse">Loading product...</p>
    </div>
  );
}
