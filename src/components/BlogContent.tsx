"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiUrl } from "@/lib/api";
import PageHero from "./PageHero";
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Search,
  Filter,
  Tag,
  BookOpen,
  Heart,
  Share2,
  Eye,
  MessageCircle,
  Star,
  TrendingUp,
  Shield,
  Users,
  Activity,
  Baby,
  Brain,
  Heart as HeartIcon,
  Bone,
  Eye as EyeIcon,
  Stethoscope,
  Pill,
  Bed,
  Thermometer,
  Syringe,
  Microscope,
  Scissors,
  ChevronLeft,
  ChevronRight,
  Zap,
  Monitor,
  X,
} from "lucide-react";

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  color: string;
  count: number;
}

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  image: string;
  image_url?: string;
  alt?: string;
  category: string;
  createdAt: string;
}

interface BlogResponse {
  success: boolean;
  data: {
    blogs: BlogPost[];
    pagination: {
      current_page: number;
      per_page: number;
      total: number;
      total_pages: number;
      has_next: boolean;
      has_prev: boolean;
    };
  };
}

interface CategoriesResponse {
  success: boolean;
  data: Category[];
}

const matchesSearchQuery = (post: BlogPost, query: string) => {
  const normalizedQuery = query.toLowerCase();
  return [post.title, post.shortDescription, post.description, post.category]
    .filter(Boolean)
    .some((value) => value!.toLowerCase().includes(normalizedQuery));
};

const BlogContent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 6,
    total: 0,
    total_pages: 0,
    has_next: false,
    has_prev: false,
  });
  const postsPerPage = 6;
  const visibleCategories = categories.filter(
    (category) => category.name.toLowerCase() !== "all",
  );
  const totalBlogCount =
    visibleCategories.reduce((total, category) => total + category.count, 0) ||
    pagination.total;
  const activeCategory =
    visibleCategories.find((category) => category.name === selectedCategory) ||
    null;
  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery.trim() !== "";

  // Function to get icon component by name
  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      "book-open": <BookOpen className="w-5 h-5" />,
      users: <Users className="w-5 h-5" />,
      shield: <Shield className="w-5 h-5" />,
      baby: <Baby className="w-5 h-5" />,
      stethoscope: <Stethoscope className="w-5 h-5" />,
      activity: <Activity className="w-5 h-5" />,
      brain: <Brain className="w-5 h-5" />,
      heart: <HeartIcon className="w-5 h-5" />,
      bone: <Bone className="w-5 h-5" />,
      eye: <EyeIcon className="w-5 h-5" />,
      zap: <Zap className="w-5 h-5" />,
      monitor: <Monitor className="w-5 h-5" />,
    };
    return iconMap[iconName] || <BookOpen className="w-5 h-5" />;
  };

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(apiUrl("api/blogs/categories"));
        const data: CategoriesResponse = await response.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const trimmedSearch = searchQuery.trim();
        let url = `${apiUrl("api/blogs")}?page=${currentPage}&limit=${postsPerPage}`;

        if (activeCategory && trimmedSearch) {
          const categoryUrl = `${apiUrl(
            "api/blogs/category/" + encodeURIComponent(activeCategory.slug),
          )}?page=1&limit=1000`;
          const response = await fetch(categoryUrl);
          const data: BlogResponse = await response.json();

          if (data.success) {
            const filteredBlogs = data.data.blogs.filter((post) =>
              matchesSearchQuery(post, trimmedSearch),
            );
            const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);
            const pageStart = (currentPage - 1) * postsPerPage;

            setBlogPosts(
              filteredBlogs.slice(pageStart, pageStart + postsPerPage),
            );
            setPagination({
              current_page: currentPage,
              per_page: postsPerPage,
              total: filteredBlogs.length,
              total_pages: totalPages,
              has_next: currentPage < totalPages,
              has_prev: currentPage > 1,
            });
          }

          return;
        }

        if (activeCategory) {
          url = `${apiUrl("api/blogs/category/" + encodeURIComponent(activeCategory.slug))}?page=${currentPage}&limit=${postsPerPage}`;
        }

        if (trimmedSearch) {
          const searchParams = new URLSearchParams({
            q: trimmedSearch,
            page: currentPage.toString(),
            limit: postsPerPage.toString(),
          });

          if (activeCategory) {
            searchParams.set("category", activeCategory.slug);
          }

          url = `${apiUrl("api/blogs/search")}?${searchParams.toString()}`;
        }

        const response = await fetch(url);
        const data: BlogResponse = await response.json();

        if (data.success) {
          setBlogPosts(data.data.blogs);
          setPagination(data.data.pagination);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, searchQuery, selectedCategory]);

  // Remove the hardcoded blogPosts array - now using dynamic data from API

  // Remove filtering logic - now handled by API
  // The API handles filtering and pagination

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Loading state
  if (loading && blogPosts.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <PageHero
          icon={<BookOpen className="w-4 h-4" />}
          badge="Healthcare Blog"
          title="Healthcare"
          subtitle="Insights"
          description="Expert articles, medical tips, and healthcare insights from our professional team to help you make informed healthcare decisions."
          highlightedWords={["professional", "team", "expert", "medical"]}
        />
        <div className="container mx-auto px-4 py-12">
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ee7f1a] mx-auto mb-4"></div>
              <p className="text-slate-600">Loading blog posts...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* PageHero Section */}
      <PageHero
        icon={<BookOpen className="w-4 h-4" />}
        badge="Healthcare Blog"
        title="Healthcare"
        subtitle="Insights"
        description="Expert articles, medical tips, and healthcare insights from our professional team to help you make informed healthcare decisions."
        highlightedWords={["professional", "team", "expert", "medical"]}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Mobile Search and Filters - Show at top on mobile */}
        <div className="lg:hidden mb-6">
          {/* Mobile Search and Filter Combined */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900">
                Quick Filters
              </h3>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 transition-all hover:bg-[#ee7f1a] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              ) : (
                <Filter className="w-5 h-5 text-slate-400" />
              )}
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent text-sm"
              />
            </div>

            {/* Compact Category Filter */}
            <div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all ${selectedCategory === "All"
                      ? "bg-[#ee7f1a] text-white shadow-md"
                      : "text-slate-600 bg-slate-100 hover:bg-slate-200"
                    }`}
                >
                  <BookOpen className="w-5 h-5" />
                  <span className="font-medium">All</span>
                  <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                    {totalBlogCount}
                  </span>
                </button>

                {visibleCategories.slice(0, 5).map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.name)}
                    className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all ${selectedCategory === category.name
                        ? "bg-[#ee7f1a] text-white shadow-md"
                        : "text-slate-600 bg-slate-100 hover:bg-slate-200"
                      }`}
                  >
                    {getIconComponent(category.icon)}
                    <span className="font-medium">{category.name}</span>
                    <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Show more categories if needed */}
              {visibleCategories.length > 5 && (
                <div className="mt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleCategories.slice(5).map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.name)}
                        className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all ${selectedCategory === category.name
                            ? "bg-[#ee7f1a] text-white shadow-md"
                            : "text-slate-600 bg-slate-100 hover:bg-slate-200"
                          }`}
                      >
                        {getIconComponent(category.icon)}
                        <span className="font-medium">{category.name}</span>
                        <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            {/* Search */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-6 mb-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">
                  Search Articles
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 transition-all hover:bg-[#ee7f1a] hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ee7f1a] focus:border-transparent"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Categories
                </h3>
                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("All")}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 transition-all hover:bg-[#ee7f1a] hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all ${selectedCategory === "All"
                      ? "bg-[#ee7f1a] text-white border border-[#ee7f1a] shadow-lg"
                      : "text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-5 h-5" />
                    <span className="font-bold">All</span>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${selectedCategory === "All"
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    {totalBlogCount}
                  </span>
                </button>

                {visibleCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all ${selectedCategory === category.name
                        ? "bg-[#ee7f1a] text-white border border-[#ee7f1a] shadow-lg"
                        : "text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    <div className="flex items-center space-x-3">
                      {getIconComponent(category.icon)}
                      <span className="font-bold">{category.name}</span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${selectedCategory === category.name
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600"
                        }`}
                    >
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "elderly care",
                  "pediatric care",
                  "mental health",
                  "cardiology",
                  "orthopedics",
                  "nutrition",
                  "emergency care",
                  "technology",
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleSearchChange(tag)}
                    className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-[#ee7f1a] hover:text-white transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-span-1 lg:col-span-3">
            {/* Results Header */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    {selectedCategory === "All"
                      ? "All Articles"
                      : selectedCategory}
                  </h2>
                  <p className="text-slate-600 mt-1 font-medium">
                    {pagination.total} article
                    {pagination.total !== 1 ? "s" : ""} found
                  </p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <div className="flex items-center space-x-2">
                      <Filter className="w-4 h-4" />
                      <span>
                        Filtered by: {selectedCategory}
                        {searchQuery.trim() ? `, "${searchQuery.trim()}"` : ""}
                      </span>
                    </div>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 transition-all hover:bg-[#ee7f1a] hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl shadow-xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200/50 overflow-hidden group"
                >
                  <div className="aspect-video bg-slate-200 relative overflow-hidden">
                    <img
                      src={
                        `${apiUrl("uploads/")}${post.image_url}` ||
                        `${apiUrl("/")}${post.image_url}`
                      }
                      alt={post.title || post.alt || "Blog Post Image"}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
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
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-slate-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>5 min read</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 mb-3 line-clamp-2 group-hover:text-[#ee7f1a] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-3 font-medium">
                      {post.shortDescription}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="w-full bg-[#ee7f1a] text-white py-3 px-4 rounded-2xl hover:bg-[#d66a0f] transition-all flex items-center justify-center space-x-2 font-bold"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {pagination.total_pages > 1 && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/50 p-4 md:p-6">
                <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                  <div className="text-sm text-slate-600 font-medium text-center md:text-left">
                    Showing{" "}
                    {(pagination.current_page - 1) * pagination.per_page + 1} to{" "}
                    {Math.min(
                      pagination.current_page * pagination.per_page,
                      pagination.total,
                    )}{" "}
                    of {pagination.total} articles
                  </div>

                  {/* Desktop Pagination */}
                  <div className="hidden md:flex items-center space-x-2">
                    <button
                      onClick={() =>
                        handlePageChange(pagination.current_page - 1)
                      }
                      disabled={!pagination.has_prev}
                      className="p-2 rounded-2xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    {Array.from(
                      { length: pagination.total_pages },
                      (_, i) => i + 1,
                    ).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-2 rounded-2xl border transition-all ${pagination.current_page === page
                            ? "bg-[#ee7f1a] text-white border-[#ee7f1a] shadow-lg"
                            : "border-slate-300 text-slate-700 hover:bg-slate-50"
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() =>
                        handlePageChange(pagination.current_page + 1)
                      }
                      disabled={!pagination.has_next}
                      className="p-2 rounded-2xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Mobile Pagination */}
                  <div className="flex md:hidden items-center justify-center space-x-2">
                    <button
                      onClick={() =>
                        handlePageChange(pagination.current_page - 1)
                      }
                      disabled={!pagination.has_prev}
                      className="p-2 rounded-2xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Show limited page numbers on mobile */}
                    <div className="flex items-center space-x-1">
                      {(() => {
                        const currentPage = pagination.current_page;
                        const totalPages = pagination.total_pages;
                        const pages = [];

                        // Always show first page
                        if (currentPage > 3) {
                          pages.push(1);
                          if (currentPage > 4) {
                            pages.push("...");
                          }
                        }

                        // Show pages around current page
                        const start = Math.max(1, currentPage - 2);
                        const end = Math.min(totalPages, currentPage + 2);

                        for (let i = start; i <= end; i++) {
                          pages.push(i);
                        }

                        // Always show last page
                        if (currentPage < totalPages - 2) {
                          if (currentPage < totalPages - 3) {
                            pages.push("...");
                          }
                          pages.push(totalPages);
                        }

                        return pages.map((page, index) => (
                          <button
                            key={index}
                            onClick={() =>
                              typeof page === "number"
                                ? handlePageChange(page)
                                : null
                            }
                            disabled={page === "..."}
                            className={`px-3 py-2 rounded-2xl border transition-all ${page === currentPage
                                ? "bg-[#ee7f1a] text-white border-[#ee7f1a] shadow-lg"
                                : page === "..."
                                  ? "border-transparent text-slate-400 cursor-default"
                                  : "border-slate-300 text-slate-700 hover:bg-slate-50"
                              }`}
                          >
                            {page}
                          </button>
                        ));
                      })()}
                    </div>

                    <button
                      onClick={() =>
                        handlePageChange(pagination.current_page + 1)
                      }
                      disabled={!pagination.has_next}
                      className="p-2 rounded-2xl border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogContent;
