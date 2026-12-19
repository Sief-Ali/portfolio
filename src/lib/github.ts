import type { Project } from "@/types/project";
import type { PinnedProject } from "@/types/github";
import { projects } from "@/content/projects";

const GITHUB_USERNAME = "Sief-Ali";

const CATEGORY_MAP: Record<Project["category"], PinnedProject["category"]> = {
  "Embedded Systems & Robotics": "Embedded Systems",
  "Backend & Systems": "Backend & Realtime",
  "Web Applications": "Web Applications",
  "Product Engineering": "Product Engineering",
  "Software Products": "Product Engineering",
};

const LANGUAGE_COLORS: Record<string, string> = {
  C: "#555555",
  "C++": "#f34b7d",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
};

interface GitHubRepositoryResponse {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  language: string | null;
  topics?: string[];
}

/**
 * Uses the portfolio's pinned metadata as the source of truth, then enriches
 * each selected repository with live GitHub statistics when the API is available.
 */
export async function getPinnedProjects(): Promise<PinnedProject[]> {
  const selectedProjects = projects
    .filter((project) => project.pinned)
    .sort((a, b) => a.order - b.order);

  const token = process.env.GITHUB_TOKEN?.trim();

  return Promise.all(
    selectedProjects.map(async (project): Promise<PinnedProject> => {
      const fallback: PinnedProject = {
        name: project.repoName,
        description: project.description,
        url: project.githubUrl ?? `https://github.com/${GITHUB_USERNAME}/${project.repoName}`,
        stargazerCount: 0,
        forkCount: 0,
        updatedAt: "",
        primaryLanguage: null,
        topics: [],
        category: CATEGORY_MAP[project.category],
        localSlug: project.slug,
        isLive: false,
      };

      try {
        const response = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${project.repoName}`,
          {
            next: { revalidate: 3600 },
            headers: {
              Accept: "application/vnd.github+json",
              "User-Agent": "Sief-Ali-Portfolio",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );

        if (!response.ok) return fallback;

        const repository = (await response.json()) as GitHubRepositoryResponse;

        return {
          ...fallback,
          name: repository.name || fallback.name,
          description: repository.description || fallback.description,
          url: repository.html_url || fallback.url,
          stargazerCount: repository.stargazers_count ?? fallback.stargazerCount,
          forkCount: repository.forks_count ?? fallback.forkCount,
          updatedAt: repository.updated_at || fallback.updatedAt,
          primaryLanguage: repository.language
            ? {
                name: repository.language,
                color: LANGUAGE_COLORS[repository.language] ?? "#8b8b8b",
              }
            : null,
          topics: repository.topics ?? [],
          isLive: true,
        };
      } catch (error) {
        console.warn(`GitHub metadata unavailable for ${project.repoName}:`, error);
        return fallback;
      }
    })
  );
}
