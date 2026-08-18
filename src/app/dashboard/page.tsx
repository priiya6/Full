"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Course {
  id: number;
  name: string;
  subject: string;
  grade: number;
  price: number;
  teacher_name: string;
  teacher_rating: number;
  description: string;
  duration: string;
  thumbnail_color: string;
}

interface CoursesResponse {
  courses: Course[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

const SUBJECTS = ["Mathematics", "Science", "English", "Social Studies", "Computer Science"];
const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);
const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating_desc", label: "Rating: High to Low" },
  { value: "rating_asc", label: "Rating: Low to High" },
];

function formatPrice(price: number): string {
  return "₹" + price.toLocaleString("en-IN");
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: fullStars }).map((_, i) => (
          <svg key={`full-${i}`} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {hasHalf && (
          <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <defs>
              <linearGradient id="halfGrad">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#475569" />
              </linearGradient>
            </defs>
            <path fill="url(#halfGrad)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <svg key={`empty-${i}`} className="w-4 h-4 text-surface-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-surface-400 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-surface-800/50 border border-surface-700/30 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-3 bg-surface-700/50 rounded-full" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-surface-700/50 rounded w-3/4" />
        <div className="h-4 bg-surface-700/50 rounded w-1/2" />
        <div className="h-4 bg-surface-700/50 rounded w-full" />
        <div className="h-4 bg-surface-700/50 rounded w-2/3" />
        <div className="flex justify-between mt-4">
          <div className="h-6 bg-surface-700/50 rounded w-20" />
          <div className="h-6 bg-surface-700/50 rounded w-24" />
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const initial = course.name.charAt(0).toUpperCase();

  return (
    <div className="bg-surface-800/50 backdrop-blur-sm border border-surface-700/30 rounded-2xl overflow-hidden hover:border-surface-600/50 transition-all duration-200 group">
      {/* Color bar */}
      <div className="h-2" style={{ backgroundColor: course.thumbnail_color }} />
      <div className="p-5">
        {/* Header with initial badge */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
            style={{ backgroundColor: course.thumbnail_color }}
          >
            {initial}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-base leading-tight group-hover:text-primary-300 transition-colors">
              {course.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-700/50 text-surface-300">
                {course.subject}
              </span>
              <span className="text-xs text-surface-500">
                Grade {course.grade}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-surface-400 leading-relaxed mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Teacher & Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-surface-700 flex items-center justify-center text-xs text-surface-300 font-medium">
            {course.teacher_name.charAt(0)}
          </div>
          <span className="text-sm text-surface-300 truncate">{course.teacher_name}</span>
        </div>
        <StarRating rating={course.teacher_rating} />

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-700/30">
          <span className="text-lg font-bold text-white">{formatPrice(course.price)}</span>
          <span className="text-xs text-surface-500 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {course.duration}
          </span>
        </div>
      </div>
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-sm">
      {label}
      <button
        onClick={onRemove}
        className="w-4 h-4 rounded-full hover:bg-primary-500/30 flex items-center justify-center transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  // Filters
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sort, setSort] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced search
  useEffect(() => {
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [searchText]);

  // Fetch user info
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUser(data.user);
      })
      .catch(() => { });
  }, []);

  // Fetch courses
  const fetchCourses = useCallback(
    async (pageNum: number, append: boolean = false) => {
      if (append) setLoadingMore(true);
      else setLoading(true);
      setError("");

      const params = new URLSearchParams();
      if (debouncedSearch) params.set("q", debouncedSearch);
      if (subject) params.set("subject", subject);
      if (grade) params.set("grade", grade);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (minRating) params.set("minRating", minRating);
      if (sort) params.set("sort", sort);
      params.set("page", String(pageNum));

      try {
        const res = await fetch(`/api/courses?${params}`);
        if (!res.ok) throw new Error("Failed to fetch courses");
        const data: CoursesResponse = await res.json();

        if (append) {
          setCourses((prev) => [...prev, ...data.courses]);
        } else {
          setCourses(data.courses);
        }
        setTotal(data.total);
        setHasMore(data.hasMore);
        setPage(pageNum);
      } catch {
        setError("Failed to load courses. Please try again.");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [debouncedSearch, subject, grade, minPrice, maxPrice, minRating, sort]
  );

  // Trigger fetch on filter change (reset to page 1)
  useEffect(() => {
    fetchCourses(1, false);
  }, [fetchCourses]);

  const handleLoadMore = () => {
    fetchCourses(page + 1, true);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  // Active filter chips
  const activeFilters: { label: string; clear: () => void }[] = [];
  if (debouncedSearch) activeFilters.push({ label: `Search: "${debouncedSearch}"`, clear: () => setSearchText("") });
  if (subject) activeFilters.push({ label: `Subject: ${subject}`, clear: () => setSubject("") });
  if (grade) activeFilters.push({ label: `Grade: ${grade}`, clear: () => setGrade("") });
  if (minPrice) activeFilters.push({ label: `Min ₹${parseInt(minPrice).toLocaleString("en-IN")}`, clear: () => setMinPrice("") });
  if (maxPrice) activeFilters.push({ label: `Max ₹${parseInt(maxPrice).toLocaleString("en-IN")}`, clear: () => setMaxPrice("") });
  if (minRating) activeFilters.push({ label: `Rating ≥ ${minRating}`, clear: () => setMinRating("") });
  if (sort) {
    const sortLabel = SORT_OPTIONS.find((s) => s.value === sort)?.label || sort;
    activeFilters.push({ label: `Sort: ${sortLabel}`, clear: () => setSort("") });
  }

  const clearAllFilters = () => {
    setSearchText("");
    setSubject("");
    setGrade("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSort("");
  };

  return (
    <div className="min-h-screen">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-surface-900/80 backdrop-blur-xl border-b border-surface-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">Learniee</span>
          </div>

          {user && (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-surface-300">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="text-sm text-surface-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-surface-700/50 transition-all disabled:opacity-50"
              >
                {loggingOut ? "..." : "Sign out"}
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome section */}
        {user && (
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
              Welcome back, {user.name.split(" ")[0]} 👋
            </h1>
            <p className="text-surface-400">
              Discover the perfect courses for your child. Browse {total} course{total !== 1 ? "s" : ""} available.
            </p>
          </div>
        )}

        {/* User Info Card */}
        {user && (
          <div className="bg-gradient-to-r from-primary-600/20 to-primary-800/10 border border-primary-500/20 rounded-2xl p-5 sm:p-6 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">{user.name}</h2>
                <p className="text-surface-400 text-sm">{user.email}</p>
                <p className="text-surface-500 text-xs mt-1">Parent Account</p>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="bg-surface-800/30 border border-surface-700/30 rounded-2xl p-4 sm:p-6 mb-6">
          {/* Search input */}
          <div className="relative mb-4">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="course-search"
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search courses by name or subject..."
              className="w-full pl-12 pr-4 py-3 bg-surface-900/50 border border-surface-600/50 rounded-xl text-white placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>

          {/* Filter toggle (mobile) */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="sm:hidden flex items-center gap-2 text-sm text-surface-300 hover:text-white mb-4 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {filtersOpen ? "Hide Filters" : "Show Filters"}
            {activeFilters.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary-500 text-white text-xs">
                {activeFilters.length}
              </span>
            )}
          </button>

          {/* Filters grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 ${filtersOpen ? "block" : "hidden sm:grid"}`}>
            <select
              id="filter-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            >
              <option value="">All Subjects</option>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              id="filter-grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            >
              <option value="">All Grades</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>Grade {g}</option>
              ))}
            </select>

            <input
              id="filter-min-price"
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min Price (₹)"
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />

            <input
              id="filter-max-price"
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max Price (₹)"
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm placeholder-surface-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />

            <select
              id="filter-rating"
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            >
              <option value="">Any Rating</option>
              <option value="3">3+ Stars</option>
              <option value="3.5">3.5+ Stars</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
            </select>

            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2.5 bg-surface-900/50 border border-surface-600/50 rounded-xl text-surface-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {activeFilters.map((f, i) => (
              <FilterChip key={i} label={f.label} onRemove={f.clear} />
            ))}
            <button
              onClick={clearAllFilters}
              className="text-xs text-surface-500 hover:text-surface-300 transition-colors ml-2"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results count */}
        {!loading && !error && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-surface-400">
              Showing {courses.length} of {total} course{total !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center mb-6">
            <svg className="w-12 h-12 text-red-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <p className="text-red-400 font-medium mb-2">Something went wrong</p>
            <p className="text-surface-400 text-sm mb-4">{error}</p>
            <button
              onClick={() => fetchCourses(1)}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl text-sm transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Course grid */}
        {!loading && !error && courses.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="px-8 py-3 bg-surface-800/50 hover:bg-surface-700/50 border border-surface-600/50 text-surface-300 hover:text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                >
                  {loadingMore ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Loading...
                    </>
                  ) : (
                    <>
                      Load More Courses
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}

        {/* No results state */}
        {!loading && !error && courses.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-20 h-20 text-surface-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-xl font-semibold text-surface-300 mb-2">No courses found</h3>
            <p className="text-surface-500 mb-6 max-w-sm mx-auto">
              Try adjusting your search terms or filters to find what you&apos;re looking for.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2.5 bg-primary-600/20 hover:bg-primary-600/30 text-primary-300 rounded-xl text-sm font-medium transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
