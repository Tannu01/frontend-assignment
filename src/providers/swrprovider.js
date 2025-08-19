"use client";

import { SWRConfig } from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function swrprovider({ children }) {
  return (
    <SWRConfig
      value={{
        fetcher,
        revalidateOnFocus: false,   // tab change par refetch off
        dedupingInterval: 300000,  // 5 mins cache
        shouldRetryOnError: false,
      }}
    >
      {children}
    </SWRConfig>
  );
}
