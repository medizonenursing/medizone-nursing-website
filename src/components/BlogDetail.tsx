"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiUrl } from "@/lib/api";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Heart,
  Share2,
  Eye,
  MessageCircle,
  Tag,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
} from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  content?: string;
  image: string;
  image_url?: string;
  alt?: string;
  category?: string;
  category_icon?: string;
  category_color?: string;
  createdAt: string;
  author?: string;
  readTime?: string;
  views?: number;
  likes?: number;
  comments?: number;
  tags?: string[];
  featured?: boolean;
}

interface RelatedBlog {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  image_url?: string;
  alt?: string;
  category: string;
  createdAt: string;
}

interface BlogResponse {
  success: boolean;
  data: {
    blog: BlogPost;
    related_blogs: RelatedBlog[];
  };
}

interface BlogDetailProps {
  slug: string;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ slug }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(145);
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<RelatedBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          apiUrl(`api/blog/${encodeURIComponent(slug)}`),
        );
        const data: BlogResponse = await response.json();

        if (data.success) {
          setBlogPost(data.data.blog);
          setRelatedBlogs(data.data.related_blogs);
        } else {
          setError("Blog post not found");
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
        setError("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container px-4 py-12 mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ee7f1a] mx-auto mb-4"></div>
              <p className="text-slate-600">Loading blog post...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !blogPost) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container px-4 py-12 mx-auto">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-slate-900">
              Blog Post Not Found
            </h1>
            <p className="mb-6 text-slate-600">
              {error || "The requested blog post could not be found."}
            </p>
            <Link
              href="/blogs"
              className="inline-flex items-center space-x-2 bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl hover:bg-[#d66a0f] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blogs</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Remove hardcoded related posts - now using API data

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = blogPost.title;

    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            url,
          )}`,
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(
            url,
          )}&text=${encodeURIComponent(title)}`,
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            url,
          )}`,
        );
        break;
      case "email":
        window.open(
          `mailto:?subject=${encodeURIComponent(
            title,
          )}&body=${encodeURIComponent(url)}`,
        );
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="relative overflow-hidden bg-slate-900">
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#ee7f1a]/90 via-[#525fe1]/85 to-[#1ba3e5]/80"
          aria-hidden
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
        <div className="relative container px-4 py-10 mx-auto sm:py-14 md:py-16 lg:py-20">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 -ml-1 text-sm font-medium text-white rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Link>

          <div className="max-w-4xl">
            {blogPost.category && (
              <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-white/20 text-white/95">
                {blogPost.category}
              </span>
            )}
            <h1 className="mb-6 text-3xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl lg:text-[2.75rem] lg:leading-[1.2]">
              {blogPost.title}
            </h1>
            <p className="max-w-3xl mb-8 text-lg leading-relaxed text-white/90 sm:text-xl">
              {blogPost.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
                  <Calendar className="w-4 h-4" />
                </span>
                {new Date(blogPost.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
                  <Clock className="w-4 h-4" />
                </span>
                {blogPost.readTime || "5 min read"}
              </span>
              <span className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
                  <User className="w-4 h-4" />
                </span>
                {blogPost.author || "Medizone"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Article Content */}
          <div className="lg:col-span-3">
            {/* Featured Image */}
            <div className="mb-10 overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-1 ring-slate-200/60">
              <div className="relative aspect-[2/1] min-h-[280px] bg-slate-200">
                <img
                  src={
                    blogPost.image_url
                      ? `${apiUrl("uploads/")}${blogPost.image_url}`
                      : blogPost.image_url
                        ? `${apiUrl("/")}${blogPost.image_url}`
                        : ""
                  }
                  alt={blogPost.title || blogPost.alt || "Blog Post Image"}
                  className="object-cover w-full h-full"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (
                      target.src !==
                      "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    ) {
                      target.src =
                        "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=1200";
                    }
                  }}
                />
                {blogPost.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#ee7f1a] text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-md">
                      Featured
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Article Body – redesigned content section */}
            <article className="mb-10">
              <div
                className="blog-content text-slate-700"
                dangerouslySetInnerHTML={{
                  __html:
                    blogPost.content ||
                    (blogPost.description
                      ? blogPost.description
                      : blogPost.shortDescription
                        ? `<p>${blogPost.shortDescription}</p>`
                        : ""),
                }}
              />
            </article>

            {/* Article footer: Tags + Share in one strip */}
            <div className="flex flex-col gap-6 p-6 rounded-2xl bg-slate-50/80 ring-1 ring-slate-200/60 sm:flex-row sm:items-center sm:justify-between">
              {blogPost.tags && blogPost.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <Tag
                    className="w-4 h-4 shrink-0 text-slate-500"
                    aria-hidden
                  />
                  {blogPost.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-sm font-medium rounded-full bg-white text-slate-600 ring-1 ring-slate-200/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-600">
                  Share:
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleShare("facebook")}
                    className="p-2.5 rounded-full text-slate-500 transition-colors hover:bg-[#1877f2] hover:text-white"
                    aria-label="Share on Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare("twitter")}
                    className="p-2.5 rounded-full text-slate-500 transition-colors hover:bg-[#1da1f2] hover:text-white"
                    aria-label="Share on X"
                  >
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare("linkedin")}
                    className="p-2.5 rounded-full text-slate-500 transition-colors hover:bg-[#0a66c2] hover:text-white"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleShare("email")}
                    className="p-2.5 rounded-full text-slate-500 transition-colors hover:bg-slate-300 hover:text-slate-800"
                    aria-label="Share by email"
                  >
                    <Mail className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Author Info */}
            <div className="p-6 mb-6 bg-white border shadow-xl rounded-2xl border-slate-200/50">
              <h3 className="mb-4 text-lg font-bold text-slate-900">
                About the Author
              </h3>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ee7f1a] to-[#525fe1] rounded-full flex items-center justify-center text-white font-bold">
                  {(blogPost.author || "Healthcare Professional")
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    {blogPost.author || "Healthcare Professional"}
                  </h4>
                  <p className="text-sm text-slate-600">
                    Healthcare Professional
                  </p>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            <div className="p-6 bg-white border shadow-xl rounded-2xl border-slate-200/50">
              <h3 className="mb-4 text-lg font-bold text-slate-900">
                Related Articles
              </h3>
              <div className="space-y-4">
                {relatedBlogs && relatedBlogs.length > 0 ? (
                  relatedBlogs.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blogs/${post.slug}`}
                      className="block group"
                    >
                      <div className="mb-3 overflow-hidden rounded-lg aspect-video bg-slate-200">
                        <img
                          src={
                            `${apiUrl("uploads/")}${post.image_url}` ||
                            `${apiUrl("/")}${post.image_url}`
                          }
                          alt={
                            post.title || post.alt || "Related Article Image"
                          }
                          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            if (
                              target.src !==
                              "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600"
                            ) {
                              target.src =
                                "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600";
                            }
                          }}
                        />
                      </div>
                      <h4 className="font-bold text-slate-900 group-hover:text-[#ee7f1a] transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                        {post.shortDescription}
                      </p>
                      <div className="flex items-center mt-2 space-x-4 text-xs text-slate-500">
                        <span>
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        <span>{post.category || "General"}</span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-slate-600">
                    No related articles found.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
