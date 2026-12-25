import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogDetail from "@/components/BlogDetail";

export const metadata: Metadata = {
  title: "Blog Post - Medizone Nursing Services",
  description: "Read our expert healthcare articles and medical insights.",
};

const BlogDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  return (
    <>
      <Header />
      <BlogDetail slug={slug} />
      <Footer />
    </>
  );
};

export default BlogDetailPage;
