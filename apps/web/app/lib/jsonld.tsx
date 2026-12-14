import {
	profile,
	staticRoutes,
	getProjectSlug,
	getDisambiguatingDescription,
	getExperienceCompanies,
	type Project,
} from "@portfolio/data";

export const SITE_URL = "https://medhanshk.me";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const NAVIGATION_ID = `${SITE_URL}/#navigation`;

export interface BreadcrumbItem {
	name: string;
	path: string;
}

/**
 * Generates Schema.org BreadcrumbList for hierarchical Google SERP navigation.
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[] = []) {
	return {
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: SITE_URL,
			},
			...items.map((crumb, idx) => ({
				"@type": "ListItem",
				position: idx + 2,
				name: crumb.name,
				item: crumb.path.startsWith("http")
					? crumb.path
					: `${SITE_URL}${crumb.path}`,
			})),
		],
	};
}

/**
 * Generates Schema.org SiteNavigationElement list for Google Sitelinks.
 * Dynamically derived from profile.ts staticRoutes and profile.projects.
 */
export function getSiteNavigationSchema() {
	const mainNavElements = staticRoutes.map((route, index) => ({
		"@type": "SiteNavigationElement",
		position: index + 1,
		name: route.name,
		description: route.description,
		url: route.path.startsWith("http")
			? route.path
			: `${SITE_URL}${route.path}`,
	}));

	const projectNavElements = profile.projects.map((proj, index) => {
		const slug = getProjectSlug(proj.title);
		return {
			"@type": "SiteNavigationElement",
			position: mainNavElements.length + index + 1,
			name: proj.title,
			description: proj.description,
			url: `${SITE_URL}/projects/${slug}`,
		};
	});

	return {
		"@type": "ItemList",
		"@id": NAVIGATION_ID,
		name: "Site Navigation",
		description:
			"Primary site navigation and sitelinks for Medhansh Kapoor's portfolio.",
		itemListElement: [...mainNavElements, ...projectNavElements],
	};
}

/**
 * Generates the canonical Schema.org Person entity for Medhansh Kapoor.
 * Unifies all identities, skills, affiliations, and verified social profiles.
 */
export function getPersonSchema() {
	const allSkills = Array.from(
		new Set(Object.values(profile.skills).flat())
	);

	return {
		"@type": "Person",
		"@id": PERSON_ID,
		name: profile.name,
		alternateName: ["Medhansh", "Medhansh-741"],
		url: SITE_URL,
		identifier: {
			"@type": "PropertyValue",
			propertyID: "Wikidata",
			value: "Q141155822",
		},
		jobTitle: "AI/ML Engineer & Full-Stack Developer",
		disambiguatingDescription: getDisambiguatingDescription(),
		description: profile.intro,
		email: `mailto:${profile.email}`,
		address: {
			"@type": "PostalAddress",
			addressLocality: "Jaipur",
			addressCountry: "IN",
		},
		sameAs: [
			profile.github,
			profile.linkedin,
			profile.x,
			profile.instagram,
			profile.cal,
			"https://www.wikidata.org/wiki/Q141155822",
		].filter(Boolean),
		nationality: {
			"@type": "Country",
			name: "India",
		},
		knowsLanguage: ["English", "Hindi"],
		award: profile.achievements.filter((achievement) => achievement.award).map(({ title }) => title),
		alumniOf: profile.education.map((edu) => ({
			"@type": "EducationalOrganization",
			name: edu.institution,
		})),
		hasOccupation: profile.experience.map((exp) => ({
			"@type": "Occupation",
			name: exp.role,
			description: exp.description,
		})),
		knowsAbout: allSkills,
	};
}

/**
 * Generates the canonical WebSite schema linking author and publisher to the Person entity.
 */
export function getWebSiteSchema() {
	return {
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		url: SITE_URL,
		name: profile.name,
		description:
			"Portfolio of Medhansh Kapoor — AI/ML Engineer and Full-Stack Developer based in Jaipur, India.",
		publisher: {
			"@id": PERSON_ID,
		},
		author: {
			"@id": PERSON_ID,
		},
	};
}

/**
 * Generates the root graph combining WebSite, Person, and SiteNavigation for global recognition.
 */
export function getRootGraphSchema() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			getWebSiteSchema(),
			getPersonSchema(),
			getSiteNavigationSchema(),
		],
	};
}

/**
 * Generates ProfilePage schema linking back to the Person entity with breadcrumbs.
 */
export function getProfilePageSchema(
	path = "",
	title = "Medhansh Kapoor",
	description = profile.intro
) {
	const pageUrl = `${SITE_URL}${path}`;
	const breadcrumbs: BreadcrumbItem[] = path
		? [{ name: title.split("—")[0].trim() || "Profile", path }]
		: [];

	const graphItems: Record<string, unknown>[] = [
		{
			"@type": "ProfilePage",
			"@id": `${pageUrl}/#profilepage`,
			url: pageUrl,
			name: title,
			dateModified: profile.contentUpdatedAt,
			description,
			isPartOf: {
				"@id": WEBSITE_ID,
			},
			mainEntity: {
				"@id": PERSON_ID,
			},
		},
	];

	if (breadcrumbs.length > 0) {
		graphItems.push(getBreadcrumbSchema(breadcrumbs));
	}

	return {
		"@context": "https://schema.org",
		"@graph": graphItems,
	};
}

function getProjectMentionsSchema(project: Project) {
	return project.mentions?.map(({ title, url, publisher, preview }) => ({
		"@type": "CreativeWork",
		name: title,
		url,
		description: preview ?? project.mentionsSummary,
		author: publisher ? { "@type": publisher.type, name: publisher.name } : undefined,
	}));
}

/**
 * Generates CollectionPage + ItemList for projects with SoftwareApplication entities and BreadcrumbList.
 */
export function getProjectsCollectionSchema() {
	const pageUrl = `${SITE_URL}/projects`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${pageUrl}/#collection`,
				url: pageUrl,
				name: "Projects — Medhansh Kapoor",
				description:
					staticRoutes.find((route) => route.path === "/projects")?.description ??
					`Explore projects by ${profile.name}.`,
				isPartOf: {
					"@id": WEBSITE_ID,
				},
				mainEntity: {
					"@type": "ItemList",
					itemListElement: profile.projects.map((proj, index) => {
						const projSlug = getProjectSlug(proj.title);
						return {
							"@type": "ListItem",
							position: index + 1,
							item: {
								"@type": "SoftwareApplication",
								"@id": proj.caseStudy?.softwareId,
								name: proj.title,
								description: proj.description,
								applicationCategory: proj.applicationCategory ?? "AI / Machine Learning Application",
								operatingSystem: "Web",
								keywords: proj.tech,
								...("award" in proj && proj.award ? { award: proj.award } : {}),
								url: proj.links.live,
								image: `${SITE_URL}/og/${projSlug}-v2.png`,
								sameAs: [proj.links.github, proj.links.demo].filter(Boolean),
								subjectOf: getProjectMentionsSchema(proj),
								[proj.collaborative ? "contributor" : "author"]: {
									"@id": PERSON_ID,
								},
								...(!proj.collaborative && {
									creator: {
										"@id": PERSON_ID,
									},
								}),
							},
						};
					}),
				},
			},
			getBreadcrumbSchema([{ name: "Projects", path: "/projects" }]),
		],
	};
}

/**
 * Generates CollectionPage + ItemList for upstream open-source contributions with BreadcrumbList.
 * Each repository is a SoftwareSourceCode node credited to the canonical Person entity.
 */
export function getOpenSourceCollectionSchema(
	projects: {
		repo: string;
		project: string;
		org: string;
		about: string;
		url: string;
		merged: number;
		open: number;
	}[] = []
) {
	const pageUrl = `${SITE_URL}/open-source`;
	const route = staticRoutes.find((item) => item.path === "/open-source");

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "CollectionPage",
				"@id": `${pageUrl}/#collection`,
				url: pageUrl,
				name: `Open Source — ${profile.name}`,
				dateModified: route?.lastModified ?? profile.contentUpdatedAt,
				description:
					route?.description ??
					`Open-source contributions by ${profile.name} to upstream community projects.`,
				isPartOf: {
					"@id": WEBSITE_ID,
				},
				mainEntity: {
					"@type": "ItemList",
					itemListElement: projects.map((project, index) => ({
						"@type": "ListItem",
						position: index + 1,
						item: {
							"@type": "SoftwareSourceCode",
							"@id": `${project.url}#source`,
							name: project.project,
							description: project.about,
							codeRepository: project.url,
							sourceOrganization: {
								"@type": "Organization",
								name: project.org,
								url: `https://github.com/${project.repo.split("/")[0]}`,
							},
							contributor: {
								"@id": PERSON_ID,
							},
						},
					})),
				},
			},
			getBreadcrumbSchema([{ name: "Open Source", path: "/open-source" }]),
		],
	};
}

/**
 * Generates WebPage schema for /experience linking to the canonical Person and BreadcrumbList.
 */
export function getExperiencePageSchema() {
	const pageUrl = `${SITE_URL}/experience`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${pageUrl}/#webpage`,
				url: pageUrl,
				name: "Experience — Medhansh Kapoor",
				dateModified: profile.contentUpdatedAt,
				description:
					`Engineering internships at ${getExperienceCompanies()}.`,
				isPartOf: {
					"@id": WEBSITE_ID,
				},
				mainEntity: {
					"@id": PERSON_ID,
				},
			},
			getBreadcrumbSchema([{ name: "Experience", path: "/experience" }]),
		],
	};
}

/**
 * Generates ItemPage + SoftwareApplication schema for a dedicated project page (/projects/[slug]) with hierarchical BreadcrumbList.
 */
export function getSingleProjectSchema(project: Project, slug: string) {
	const pageUrl = `${SITE_URL}/projects/${slug}`;
	const ogImageUrl = `${SITE_URL}/og/${slug}-v2.png`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ItemPage",
				"@id": `${pageUrl}/#webpage`,
				url: pageUrl,
				name: project.seoTitle,
				dateModified: project.lastModified,
				author: project.caseStudy || !project.collaborative ? { "@id": PERSON_ID } : undefined,
				description: project.description,
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: ogImageUrl,
					contentUrl: ogImageUrl,
					caption: `${project.title} Preview`,
				},
				isPartOf: {
					"@id": WEBSITE_ID,
				},
				mainEntity: {
					"@type": "SoftwareApplication",
					"@id": project.caseStudy?.softwareId ?? `${pageUrl}/#software`,
					name: project.title,
					description: project.description,
					applicationCategory: project.applicationCategory ?? "AI / Machine Learning Application",
					operatingSystem: "Web",
					keywords: project.tech,
					...("award" in project && project.award ? { award: project.award } : {}),
					url: project.links.live,
					image: ogImageUrl,
					sameAs: [project.links.github, project.links.demo].filter(Boolean),
					subjectOf: getProjectMentionsSchema(project),
					[project.collaborative ? "contributor" : "author"]: {
						"@id": PERSON_ID,
					},
					...(!project.collaborative && {
						creator: {
							"@id": PERSON_ID,
						},
					}),
					...(!project.caseStudy && {
						offers: {
							"@type": "Offer",
							price: "0",
							priceCurrency: "USD",
						},
					}),
				},
			},
			getBreadcrumbSchema([
				{ name: "Projects", path: "/projects" },
				{ name: project.title, path: `/projects/${slug}` },
			]),
		],
	};
}

/**
 * Safe JSON-LD Server Component with XSS sanitation.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replace(/</g, "\\u003c"),
			}}
		/>
	);
}
