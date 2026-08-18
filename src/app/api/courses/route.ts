import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { seedCourses } from "@/lib/seed";

const PAGE_SIZE = 9;

export async function GET(request: NextRequest) {
  try {
    const db = getDb();
    seedCourses(); // Ensure courses are seeded

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const subject = searchParams.get("subject") || "";
    const grade = searchParams.get("grade") || "";
    const minPrice = searchParams.get("minPrice") || "";
    const maxPrice = searchParams.get("maxPrice") || "";
    const minRating = searchParams.get("minRating") || "";
    const sort = searchParams.get("sort") || "";
    const page = parseInt(searchParams.get("page") || "1", 10);

    const conditions: string[] = [];
    const params: (string | number)[] = [];

    if (q) {
      conditions.push("(name LIKE ? OR subject LIKE ?)");
      params.push(`%${q}%`, `%${q}%`);
    }

    if (subject) {
      conditions.push("subject = ?");
      params.push(subject);
    }

    if (grade) {
      conditions.push("grade = ?");
      params.push(parseInt(grade, 10));
    }

    if (minPrice) {
      conditions.push("price >= ?");
      params.push(parseFloat(minPrice));
    }

    if (maxPrice) {
      conditions.push("price <= ?");
      params.push(parseFloat(maxPrice));
    }

    if (minRating) {
      conditions.push("teacher_rating >= ?");
      params.push(parseFloat(minRating));
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    let orderClause = "ORDER BY id ASC";
    if (sort === "price_asc") orderClause = "ORDER BY price ASC";
    else if (sort === "price_desc") orderClause = "ORDER BY price DESC";
    else if (sort === "rating_desc") orderClause = "ORDER BY teacher_rating DESC";
    else if (sort === "rating_asc") orderClause = "ORDER BY teacher_rating ASC";

    const offset = (page - 1) * PAGE_SIZE;

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM courses ${whereClause}`;
    const { total } = db.prepare(countQuery).get(...params) as { total: number };

    // Get page of results
    const dataQuery = `SELECT * FROM courses ${whereClause} ${orderClause} LIMIT ? OFFSET ?`;
    const courses = db.prepare(dataQuery).all(...params, PAGE_SIZE, offset);

    return NextResponse.json({
      courses,
      total,
      page,
      pageSize: PAGE_SIZE,
      hasMore: offset + PAGE_SIZE < total,
    });
  } catch (error) {
    console.error("Courses API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
