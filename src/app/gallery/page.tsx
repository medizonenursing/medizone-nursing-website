"use client";

import { useState, useEffect, useRef } from "react";
import { apiUrl } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import {
  Camera,
  Phone,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

interface GalleryImage {
  id: number;
  title: string;
  category: string;
  image: string;
  image_url?: string;
  alt: string;
  description?: string;
  createdAt: string;
}

interface GalleryCategory {
  name: string;
  count: number;
}

interface GalleryResponse {
  success: boolean;
  data: {
    images: GalleryImage[];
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
  data: GalleryCategory[];
}

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 12,
    total: 0,
    total_pages: 0,
    has_next: false,
    has_prev: false,
  });
  const imagesPerPage = 12;
  const isFirstPageRender = useRef(true);
  const galleryCategories = categories.filter(
    (category) => category.name.toLowerCase() !== "all",
  );
  const allImagesCount =
    galleryCategories.reduce((total, category) => total + category.count, 0) ||
    pagination.total;

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(apiUrl("api/gallery/categories"));
        const data: CategoriesResponse = await response.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error("Error fetching gallery categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch gallery images
  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        let url = `${apiUrl("api/gallery")}?page=${currentPage}&limit=${imagesPerPage}`;

        if (selectedCategory !== "All") {
          url = `${apiUrl("api/gallery/category/" + encodeURIComponent(selectedCategory))}?page=${currentPage}&limit=${imagesPerPage}`;
        }

        const response = await fetch(url);
        const data: GalleryResponse = await response.json();

        if (data.success) {
          setGalleryImages(data.data.images);
          setPagination(data.data.pagination);
        }
      } catch (error) {
        console.error("Error fetching gallery images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, [currentPage, selectedCategory, imagesPerPage]);

  // Scroll to top when pagination page changes
  useEffect(() => {
    if (isFirstPageRender.current) {
      isFirstPageRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Remove hardcoded gallery photos - now using dynamic data from API

  // Remove hardcoded filtering - now handled by API

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id,
    );
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(
      (img) => img.id === selectedImage.id,
    );
    const prevIndex =
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setSelectedImage(galleryImages[prevIndex]);
  };

  // Loading state
  if (loading && galleryImages.length === 0) {
    return (
      <main className="min-h-screen bg-white" role="main">
        <Header />
        <PageHero
          icon={<Camera className="w-4 h-4" />}
          badge="Photo Gallery"
          title="Healthcare"
          subtitle="Gallery"
          description="Explore our healthcare facilities, team, and services through our photo gallery."
          highlightedWords={["healthcare", "facilities", "team", "services"]}
        />
        <div className="container px-4 py-12 mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ee7f1a] mx-auto mb-4"></div>
              <p className="text-slate-600">Loading gallery images...</p>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white" role="main">
      <Header />

      <PageHero
        icon={<Camera className="w-4 h-4" />}
        badge="Photo Gallery"
        title="Healthcare"
        subtitle="Gallery"
        description="Explore our healthcare facilities, team, and services through our photo gallery."
        highlightedWords={["healthcare", "facilities", "team", "services"]}
      />

      {/* Categories */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setSelectedCategory("All");
                setCurrentPage(1);
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                selectedCategory === "All"
                  ? "bg-[#ee7f1a] text-white shadow-lg"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span>All Images</span>
              <span className="px-2 py-1 text-xs rounded-full bg-white/20">
                {allImagesCount}
              </span>
            </button>

            {galleryCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedCategory(category.name);
                  setCurrentPage(1);
                }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                  selectedCategory === category.name
                    ? "bg-[#ee7f1a] text-white shadow-lg"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <span>{category.name}</span>
                <span className="px-2 py-1 text-xs rounded-full bg-white/20">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {galleryImages.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden transition-all duration-300 transform bg-white border shadow-xl cursor-pointer group rounded-3xl hover:shadow-3xl hover:-translate-y-2 border-slate-200/50"
                // onClick={() => handleImageClick(photo)}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={
                      photo.image_url
                        ? `${apiUrl("/")}${photo.image_url}`
                        : photo.image_url
                          ? `${apiUrl("/")}${photo.image_url}`
                          : ""
                    }
                    alt={photo.title || photo.alt || "Gallery Image"}
                    className="w-full h-full transition-transform duration-700  objec group-hover:scale-110"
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

                  {/* <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 bg-black/0 group-hover:bg-black/20">
                    <div className="transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                      <div className="p-3 rounded-full bg-white/90">
                        <Camera className="w-6 h-6 text-slate-900" />
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.total_pages > 1 && (
            <div className="mt-12">
              {/* Desktop Pagination */}
              <div className="items-center justify-center hidden space-x-2 md:flex">
                <button
                  onClick={() =>
                    setCurrentPage(Math.max(1, pagination.current_page - 1))
                  }
                  disabled={!pagination.has_prev}
                  className="px-4 py-2 transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {Array.from(
                  { length: pagination.total_pages },
                  (_, i) => i + 1,
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-2xl font-bold transition-all ${
                      pagination.current_page === page
                        ? "bg-[#ee7f1a] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage(
                      Math.min(
                        pagination.total_pages,
                        pagination.current_page + 1,
                      ),
                    )
                  }
                  disabled={!pagination.has_next}
                  className="px-4 py-2 transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>

              {/* Mobile Pagination */}
              <div className="flex items-center justify-center space-x-1 md:hidden">
                <button
                  onClick={() =>
                    setCurrentPage(Math.max(1, pagination.current_page - 1))
                  }
                  disabled={!pagination.has_prev}
                  className="px-3 py-2 text-sm transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Prev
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
                          typeof page === "number" ? setCurrentPage(page) : null
                        }
                        disabled={page === "..."}
                        className={`px-3 py-2 rounded-2xl font-bold transition-all text-sm ${
                          page === currentPage
                            ? "bg-[#ee7f1a] text-white"
                            : page === "..."
                              ? "bg-transparent text-slate-400 cursor-default"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {page}
                      </button>
                    ));
                  })()}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage(
                      Math.min(
                        pagination.total_pages,
                        pagination.current_page + 1,
                      ),
                    )
                  }
                  disabled={!pagination.has_next}
                  className="px-3 py-2 text-sm transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute z-10 p-2 text-white transition-all rounded-full top-4 right-4 bg-white/20 hover:bg-white/30"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={prevImage}
              className="absolute z-10 p-2 text-white transition-all transform -translate-y-1/2 rounded-full left-4 top-1/2 bg-white/20 hover:bg-white/30"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute z-10 p-2 text-white transition-all transform -translate-y-1/2 rounded-full right-4 top-1/2 bg-white/20 hover:bg-white/30"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="object-contain max-w-full max-h-full rounded-2xl"
            />

            <div className="absolute text-center text-white bottom-4 left-4 right-4">
              <h3 className="mb-2 text-xl font-bold">{selectedImage.title}</h3>
              <p className="text-white/80">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 border-t bg-gradient-to-r from-slate-50 to-slate-100 border-slate-200">
        <div className="container px-4 mx-auto">
          <div className="text-center text-slate-900">
            <h2 className="mb-6 text-4xl font-black lg:text-5xl">
              Visit Our Facility
            </h2>
            <p className="max-w-2xl mx-auto mb-8 text-xl font-medium text-slate-600">
              See our healthcare facilities in person and meet our professional
              team.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="bg-[#ee7f1a] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#d66a0f] transition-all transform hover:scale-105 flex items-center justify-center space-x-3 shadow-xl"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </Link>
              <Link
                href="/contact"
                className="group bg-[#525fe1] text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base lg:text-lg hover:bg-[#4248c9] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <MapPin className="w-5 h-5" />
                <span>Visit Us</span>
              </Link>
            </div>
            <div className="mt-8 text-sm text-slate-500">
              <p>
                Services available in PAN India. Cities like - Lucknow,
                Gorakhpur, Kanpur, Prayagraj, Noida, Delhi-NCR,
                Bangalore, Mumbai, etc.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default GalleryPage;
