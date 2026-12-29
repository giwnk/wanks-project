import { getSupabase } from "@/lib/supabase/get-supabase";
import { MESSAGES } from "@/shared/constants/message.constant";
import {
  ActionResponse,
  CoreTechStack,
  FeaturedProject,
  PaginatedResponse,
} from "@/shared/types";

export interface GetProjectsParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: string;
  techStack?: string;
}

type RawProjectRow = Omit<FeaturedProject, "tags"> & {
  tags?: CoreTechStack[] | null;
  project_tags?: Array<{ tags: CoreTechStack | null }> | null;
};

interface ProjectFilterRow {
  status: string | null;
  category: string | null;
}

interface TagNameRow {
  name: string | null;
}

function normalizeProjectTags(item: RawProjectRow): FeaturedProject {
  const { project_tags, tags, ...rest } = item;
  const normalizedTags =
    tags ??
    project_tags
      ?.map((pt) => pt.tags)
      .filter((tag): tag is CoreTechStack => Boolean(tag)) ??
    [];

  return {
    ...rest,
    tags: normalizedTags,
  };
}

/**
 * Service untuk mengambil data daftar project dengan pagination dan filter dari Supabase
 */
export async function getProjects({
  page = 1,
  limit = 10,
  search = "",
  category = "",
  status = "",
  techStack = "",
}: GetProjectsParams = {}): Promise<PaginatedResponse<FeaturedProject>> {
  try {
    const supabase = await getSupabase();

    const hasTechStackFilter = Boolean(
      techStack.trim() && techStack !== "Semua",
    );

    // Hitung offset range untuk Supabase pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const selectQuery = hasTechStackFilter
      ? `*, tags!inner (*)`
      : `*, tags (*)`;

    let query = supabase
      .from("projects")
      .select(selectQuery, { count: "exact" });

    // Apply Filter Search (Judul atau Deskripsi)
    if (search.trim()) {
      const searchTerm = `%${search.trim()}%`;
      query = query.or(
        `title.ilike.${searchTerm},description.ilike.${searchTerm},subtitle.ilike.${searchTerm}`,
      );
    }

    // Apply Filter Category
    if (category.trim() && category !== "Semua") {
      query = query.ilike("category", `%${category.trim()}%`);
    }

    // Apply Filter Status
    if (status.trim() && status !== "Semua") {
      query = query.ilike("status", `%${status.trim()}%`);
    }

    if (hasTechStackFilter) {
      query = query.ilike("tags.name", `%${techStack.trim()}%`);
    }

    // Ordering: is_featured true first, then display_order, then created_at fallback, and Range Pagination
    query = query
      .order("is_featured", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .range(from, to);

    const { data, count, error } = await query;

    if (error) {
      console.error("--> Supabase getProjects Error:", error.message);
      return {
        success: false,
        error: error.message || MESSAGES.ERROR.DEFAULT,
      };
    }

    const totalItems = count ?? 0;
    const totalPages = Math.ceil(totalItems / limit) || 1;
    const formattedData = ((data ?? []) as unknown as RawProjectRow[]).map(
      normalizeProjectTags,
    );

    return {
      success: true,
      message: MESSAGES.SUCCESS.DEFAULT,
      data: {
        items: formattedData,
        meta: {
          page,
          limit,
          totalItems,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      },
    };
  } catch (err) {
    console.error("--> Catch Error in getProjects:", err);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

/**
 * Service untuk mengambil detail single project berdasarkan slug
 */
export async function getProjectBySlug(
  slug: string,
): Promise<ActionResponse<FeaturedProject>> {
  try {
    const supabase = await getSupabase();

    const { data, error } = await supabase
      .from("projects")
      .select(
        `
        *,
        tags (
          *
        )
      `,
      )
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("--> Supabase getProjectBySlug Error:", error.message);
      return {
        success: false,
        error: error.message || MESSAGES.ERROR.DEFAULT,
      };
    }

    if (!data) {
      return {
        success: false,
        error: MESSAGES.ERROR.NOT_FOUND,
      };
    }

    const formattedProject = normalizeProjectTags(
      data as unknown as RawProjectRow,
    );

    return {
      success: true,
      message: MESSAGES.SUCCESS.DEFAULT,
      data: formattedProject,
    };
  } catch (err) {
    console.error("--> Catch Error in getProjectBySlug:", err);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}

/**
 * Service untuk mengambil opsi filter (status, category, techStack) secara utuh dari Supabase
 * agar opsi dropdown tidak hilang saat filter aktif.
 */
export async function getProjectFilterOptions(): Promise<{
  statuses: string[];
  categories: string[];
  techStacks: string[];
}> {
  try {
    const supabase = await getSupabase();

    const [{ data: projects }, { data: tags }] = await Promise.all([
      supabase.from("projects").select("status, category"),
      supabase.from("tags").select("name"),
    ]);

    const projectRows = (projects ?? []) as ProjectFilterRow[];
    const tagRows = (tags ?? []) as TagNameRow[];

    const statuses = Array.from(
      new Set(
        projectRows
          .map((p) => p.status)
          .filter((val): val is string => Boolean(val)),
      ),
    );
    const categories = Array.from(
      new Set(
        projectRows
          .map((p) => p.category)
          .filter((val): val is string => Boolean(val)),
      ),
    );
    const techStacks = Array.from(
      new Set(
        tagRows
          .map((t) => t.name)
          .filter((val): val is string => Boolean(val)),
      ),
    );

    return {
      statuses:
        statuses.length > 0 ? statuses : ["Completed", "In Progress", "Planned"],
      categories:
        categories.length > 0
          ? categories
          : ["Web", "Mobile", "UI/UX", "Backend"],
      techStacks:
        techStacks.length > 0
          ? techStacks
          : [
              "React",
              "Next.js",
              "TypeScript",
              "TailwindCSS",
              "Node.js",
              "Supabase",
            ],
    };
  } catch (err) {
    console.error("--> Catch Error in getProjectFilterOptions:", err);
    return {
      statuses: ["Completed", "In Progress", "Planned"],
      categories: ["Web", "Mobile", "UI/UX", "Backend"],
      techStacks: [
        "React",
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Supabase",
      ],
    };
  }
}

/**
 * Service untuk mengambil daftar featured projects (is_featured = true)
 */
export async function getFeaturedProject(): Promise<
  ActionResponse<FeaturedProject[]>
> {
  try {
    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from("projects")
      .select(`
        *,
        tags (
          *
        )
      `)
      .eq("is_featured", true)
      .order("display_order", { ascending: true });

    if (error) {
      console.error(
        "--> Supabase Featured Projects Error:",
        error.message,
        error,
      );
      return {
        success: false,
        error: error.message || MESSAGES.ERROR.DEFAULT,
      };
    }

    if (!data) {
      return {
        success: false,
        error: MESSAGES.ERROR.NOT_FOUND,
      };
    }

    const formattedData = ((data ?? []) as unknown as RawProjectRow[]).map(
      normalizeProjectTags,
    );

    return {
      success: true,
      message: MESSAGES.SUCCESS.DEFAULT,
      data: formattedData,
    };
  } catch (err) {
    console.error("--> Catch Error in getFeaturedProject:", err);
    return {
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
    };
  }
}
