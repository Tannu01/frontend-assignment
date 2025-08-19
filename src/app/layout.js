// app/layout.js
import "./globals.css";

import Header from "../components/header/Header.jsx";
// import { CartProvider } from '@/context/CartContext';
import Loading from "./loading";
import { Suspense } from "react";
import SWRProvider from "../providers/swrprovider";


export const metadata = {
  title: "My Store",
  description: "An awesome store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SWRProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              <Suspense fallback={<Loading />}>{children}</Suspense>
            </main>
          </div>
        </SWRProvider>
      </body>
    </html>
  );
}
