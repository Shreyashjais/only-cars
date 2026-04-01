import Breadcrumbs from "@/components/general/breadcrumbs";
import { newsDetail } from "@/utils/constant";
import Image from "next/image";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;

  if (slug !== newsDetail.slug) {
    notFound();
  }

  const article = newsDetail;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "News", href: "/news" },
    { label: article.title },
  ];

  return (
    <section className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto  gap-10">
        <div className="">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="relative w-full h-[300px] lg:h-[420px] rounded-xl overflow-hidden">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold mt-8">
            {article.title}
          </h1>

          <div className="flex text-left text-xs lg:text-sm text-gray-500 mt-3">
            <span className="lg:mr-4 mr-1">Written by {article.author}</span>
            <span>|</span>
            <span className="lg:mx-4 mx-1">{article.date}</span>
            <span>|</span>
            <span className="lg:ml-4 ml-1">{article.readTime}</span>
          </div>

          <div
            className="prose news-content max-w-none mt-8 prose-img:rounded-xl prose-h2:mt-12 prose-h2:font-bold"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </div>
    </section>
  );
}
