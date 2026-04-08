"use client";

import MarketingNav from "./MarketingNav";
import MarketingFooter from "./MarketingFooter";
import MouseGlow from "./MouseGlow";

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <>
      <MouseGlow />
      <MarketingNav />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </>
  );
}
