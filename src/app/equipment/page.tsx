"use client";

import { useState, useEffect } from "react";
import { apiUrl } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServiceCTA from "@/components/ServiceCTA";
import {
  Search,
  ShoppingCart,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

interface Equipment {
  id: number;
  name: string;
  description: string;
  image: string;
  price?: string;
  category: string;
  status: string;
  createdAt: string;
}

interface EquipmentResponse {
  success: boolean;
  data: {
    equipment: Equipment[];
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

const EquipmentPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 12,
    total: 0,
    total_pages: 0,
    has_next: false,
    has_prev: false,
  });
  const itemsPerPage = 12;

  // Fetch equipment
  useEffect(() => {
    const fetchEquipment = async () => {
      setLoading(true);
      try {
        let url = `${apiUrl("api/public/equipment")}?page=${currentPage}&limit=${itemsPerPage}`;

        if (searchQuery) {
          url = `${apiUrl("api/public/equipment/search")}?q=${encodeURIComponent(searchQuery)}&page=${currentPage}&limit=${itemsPerPage}`;
        }

        const response = await fetch(url);
        const data: EquipmentResponse = await response.json();

        if (data.success) {
          setEquipment(data.data.equipment);
          setPagination(data.data.pagination);
        }
      } catch (error) {
        console.error("Error fetching equipment:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipment();
  }, [currentPage, searchQuery, itemsPerPage]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // WhatsApp contact function
  const handleWhatsAppContact = (productName: string) => {
    const message = `Hi! I want to know more about this product: ${productName}. Could you please provide me with more details, pricing, and availability?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918739077780?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  // Loading state
  if (loading && equipment.length === 0) {
    return (
      <main className="min-h-screen bg-white" role="main">
        <Header />
        <PageHero
          icon={<ShoppingCart className="w-4 h-4" />}
          badge="Medical Equipment"
          title="Equipment &"
          subtitle="Services"
          description="Explore our comprehensive range of medical equipment and healthcare services available for rent or purchase."
          highlightedWords={["medical", "equipment", "healthcare", "services"]}
        />
        <div className="container px-4 py-12 mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ee7f1a] mx-auto mb-4"></div>
              <p className="text-slate-600">Loading equipment...</p>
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
        icon={<ShoppingCart className="w-4 h-4" />}
        badge="Medical Equipment"
        title="Equipment's For Rent &"
        subtitle="Sale"
        description="Explore our comprehensive range of medical equipment  available for rent or purchase."
        highlightedWords={["medical", "equipment", "healthcare", "services"]}
      />

      {/* Search and Filter Section */}
      <div className="py-8 bg-slate-50">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative">
                <Search className="absolute w-5 h-5 transform -translate-y-1/2 left-4 top-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search equipment and services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 focus:border-[#ee7f1a] focus:ring-2 focus:ring-[#ee7f1a]/20 outline-none transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#ee7f1a] text-white px-6 py-2 rounded-xl hover:bg-[#d66a0f] transition-all"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Equipment Grid */}
      <div className="container px-4 py-12 mx-auto">
        {/* Results Header */}
        <div className="flex flex-col items-start justify-between mb-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              {searchQuery
                ? `Search Results for "${searchQuery}"`
                : "All Equipments "}
            </h2>
            <p className="text-slate-600">
              Showing {pagination.total} items
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
        </div>

        {/* Equipment Grid - Simplified Design */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {equipment.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden transition-all duration-300 transform bg-white border shadow-lg group rounded-2xl hover:shadow-xl hover:-translate-y-1 border-slate-200/50"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={
                    apiUrl("/") + item.image ||
                    "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600"
                  }
                  alt={item.name}
                  className="object-cover w-full h-48 transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600";
                  }}
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#ee7f1a] text-white px-3 py-1 rounded-full text-xs font-medium">
                    {item.category || "Equipment"}
                  </span>
                </div>
              </div>

              {/* Content - Simplified */}
              <div className="p-6">
                <h3 className="font-bold text-sm text-center text-slate-900 mb-2 group-hover:text-[#ee7f1a] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {item.description}
                </p>

                {/* Price - Only show if available */}
                {item.price && (
                  <div className="mt-3">
                    <span className="text-lg font-bold text-[#ee7f1a]">
                      ₹{item.price}
                    </span>
                  </div>
                )}

                {/* WhatsApp Contact Button */}
                <div className="mt-4">
                  <button
                    onClick={() => handleWhatsAppContact(item.name)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-1 sm:space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    <span className="hidden sm:inline">
                      Contact on WhatsApp
                    </span>
                    <span className="sm:hidden">WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {equipment.length === 0 && !loading && (
          <div className="py-12 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h3 className="mb-2 text-xl font-bold text-slate-900">
              No equipment found
            </h3>
            <p className="mb-6 text-slate-600">
              {searchQuery
                ? `No equipment found for "${searchQuery}". Try a different search term.`
                : "No equipment available in this category."}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="bg-[#ee7f1a] text-white px-6 py-3 rounded-2xl hover:bg-[#d66a0f] transition-all"
            >
              View All Equipment
            </button>
          </div>
        )}

        {/* Pagination */}
        {pagination.total_pages > 1 && (
          <div className="mt-12">
            {/* Desktop Pagination */}
            <div className="hidden md:flex items-center justify-center space-x-2">
              <button
                onClick={() => handlePageChange(pagination.current_page - 1)}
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
                  onClick={() => handlePageChange(page)}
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
                onClick={() => handlePageChange(pagination.current_page + 1)}
                disabled={!pagination.has_next}
                className="px-4 py-2 transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>

            {/* Mobile Pagination */}
            <div className="flex md:hidden items-center justify-center space-x-1">
              <button
                onClick={() => handlePageChange(pagination.current_page - 1)}
                disabled={!pagination.has_prev}
                className="px-3 py-2 transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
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
                        typeof page === "number" ? handlePageChange(page) : null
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
                onClick={() => handlePageChange(pagination.current_page + 1)}
                disabled={!pagination.has_next}
                className="px-3 py-2 transition-all rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <ServiceCTA
        title="Need Medical Equipment?"
        description="Contact us for expert advice on medical equipment rental and purchase. Our team is here to help you find the right solution."
        className="py-16 bg-gradient-to-r from-[#ee7f1a] via-[#525fe1] to-[#1ba3e5]"
      />

      <Footer />
    </main>
  );
};

export default EquipmentPage;
