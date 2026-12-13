"use client";

import dynamic from "next/dynamic";

const PortfolioFilter = dynamic(() => import("./PortfolioFilter"), {
  ssr: false,
});

export default PortfolioFilter;
