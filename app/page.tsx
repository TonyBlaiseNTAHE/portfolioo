import dynamic from "next/dynamic";

const PortfolioPageClient = dynamic(() => import("../components/portfolio-page-client"), {
  ssr: false,
});

export default function HomePage() {
  return <PortfolioPageClient />;
}
