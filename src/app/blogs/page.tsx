import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogContent from "@/components/BlogContent";

export const metadata: Metadata = {
  title:
    "Healthcare Blog - Medizone Nursing Services | Health Tips & Medical Insights",
  description:
    "Read expert healthcare articles, medical tips, nursing care advice, and health insights from Medizone Nursing Services. Stay informed about home healthcare and medical care.",
  keywords: [
    "healthcare blog",
    "medical tips",
    "nursing care advice",
    "health articles",
    "home healthcare tips",
    "medical insights",
    "healthcare news",
    "nursing blog",
  ],
  openGraph: {
    title: "Healthcare Blog - Medizone Nursing Services",
    description:
      "Expert healthcare articles, medical tips, and nursing care advice from Medizone Nursing Services.",
    url: "https://medizonenursingservices.com/blogs",
  },
};

const BlogsPage = () => {
  return (
    <>
      <Header />
      <BlogContent />
      <Footer />
    </>
  );
};

export default BlogsPage;
