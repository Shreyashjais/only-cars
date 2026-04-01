import NewsGrid from "@/components/news/newsGrid";
import { newsData } from "@/utils/constant";

export default function NewsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-6 lg:py-16">
      <NewsGrid news={newsData} />
    </section>
  );
}
