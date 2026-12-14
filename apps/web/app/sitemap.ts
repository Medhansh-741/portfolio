import { getProjectSlug, profile, projectsUpdatedAt, staticRoutes } from "@portfolio/data";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://medhanshk.me";
	const lastModified = profile.contentUpdatedAt;

	const staticRouteUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
		url: route.path.startsWith("http") ? route.path : `${baseUrl}${route.path}`,
		lastModified: route.lastModified ?? (route.path === "/projects" ? projectsUpdatedAt : lastModified),
	}));

	const projectUrls: MetadataRoute.Sitemap = profile.projects.map((p) => ({
		url: `${baseUrl}/projects/${getProjectSlug(p.title)}`,
		lastModified: p.lastModified ?? lastModified,
	}));

	return [{ url: baseUrl, lastModified: projectsUpdatedAt }, ...staticRouteUrls, ...projectUrls];
}
