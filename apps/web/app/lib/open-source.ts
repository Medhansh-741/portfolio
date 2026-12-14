// Open-source contributions to upstream community projects, fetched live from GitHub.
// Only the repos listed here are counted: team and hackathon repos are deliberately excluded,
// so a new repo never slips into the totals by accident.

const AUTHOR = process.env.GITHUB_USERNAME || "Medhansh-741";

// `about`: one line on what each project does, written from its GitHub description.
export const UPSTREAM = [
	{ repo: "commons-app/apps-android-commons", project: "Wikimedia Commons Android", org: "Wikimedia Commons", about: "Android app for uploading photos to Wikimedia Commons." },
	{ repo: "hiero-ledger/hiero-sdk-js", project: "Hiero SDK (JavaScript)", org: "Hiero", about: "JavaScript/TypeScript SDK for building on Hedera and other Hiero networks." },
	{ repo: "hiero-ledger/hiero-sdk-go", project: "Hiero SDK (Go)", org: "Hiero", about: "Go SDK for building on Hedera and other Hiero networks." },
	{ repo: "OWASP/cve-lite-cli", project: "CVE Lite CLI", org: "OWASP", about: "Scans JavaScript and TypeScript dependencies for known vulnerabilities." },
	{ repo: "OWASP/Nest", project: "OWASP Nest", org: "OWASP", about: "OWASP's platform for discovering and getting involved in its projects." },
	{ repo: "sugarlabs/musicblocks-v4", project: "Music Blocks v4", org: "Sugar Labs", about: "Rewrite of Music Blocks, a visual language for learning music and coding." },
	{ repo: "kubescape/kubescape", project: "Kubescape", org: "Kubescape", about: "Open-source Kubernetes security platform for IDEs, CI/CD pipelines, and clusters." },
	{ repo: "kubescape/opa-utils", project: "OPA Utils", org: "Kubescape", about: "Shared OPA and Rego utilities used by the Kubescape scanners." },
	{ repo: "meshery/meshkit", project: "MeshKit", org: "Meshery", about: "Common Go framework that Meshery's cloud-native components are built on." },
	{ repo: "meshery-extensions/meshery-mcp-server", project: "Meshery MCP Server", org: "Meshery", about: "MCP server that helps build and validate Meshery designs." },
] as const;

// Optional one-line notes, keyed "owner/repo#number". Live data can't say why a PR mattered.
const NOTES: Record<string, string> = {
	"commons-app/apps-android-commons#7317":
		"When captions or depicts fail after the file has uploaded, only those are retried instead of the whole upload.",
	"hiero-ledger/hiero-sdk-js#4770": "Chunk setters can no longer change a transaction after it has been frozen.",
};

export type PullState = "merged" | "open" | "closed";

export interface Pull {
	repo: string;
	number: number;
	title: string;
	url: string;
	state: PullState;
	date: string; // merged date for merged PRs, opened date otherwise (YYYY-MM-DD)
	additions: number;
	deletions: number;
	files: number;
	note?: string;
}

export interface UpstreamProject {
	repo: string;
	avatar: string; // org logo URL, served same-origin via /api/org-logo
	project: string;
	org: string;
	about: string;
	url: string;
	stars: number;
	pulls: Pull[];
	merged: number;
	open: number;
}

export interface OpenSourceStats {
	projects: UpstreamProject[];
	merged: number;
	open: number;
	closed: number;
	additions: number;
	deletions: number;
	reviews: number;
	latestMerge?: Pull & { project: string; org: string };
}

type GraphPull = {
	number: number;
	title: string;
	url: string;
	state: "MERGED" | "OPEN" | "CLOSED";
	createdAt: string;
	mergedAt: string | null;
	additions: number;
	deletions: number;
	changedFiles: number;
	repository: { nameWithOwner: string; stargazerCount: number; owner: { avatarUrl: string } };
};

type GraphResponse = {
	data?: {
		pulls?: { pageInfo?: { hasNextPage: boolean; endCursor: string | null }; nodes?: GraphPull[] };
		reviews?: { issueCount: number };
	};
};

const repoFilter =UPSTREAM.map(({ repo }) => `repo:${repo}`).join(" ");

const QUERY = `
	query($pulls: String!, $reviews: String!, $after: String) {
		pulls: search(query: $pulls, type: ISSUE, first: 100, after: $after) {
			pageInfo { hasNextPage endCursor }
			nodes {
				... on PullRequest {
					number title url state createdAt mergedAt additions deletions changedFiles
					repository { nameWithOwner stargazerCount owner { avatarUrl(size: 48) } }
				}
			}
		}
		reviews: search(query: $reviews, type: ISSUE, first: 1) { issueCount }
	}
`;

/** Returns null when GitHub can't be reached, so pages can show a fallback instead of failing the build. */
export async function getOpenSourceStats(): Promise<OpenSourceStats | null> {
	const token = process.env.GITHUB_TOKEN;
	if (!token) return null; // GitHub's GraphQL API requires a token

	try {
		// GitHub search returns at most 100 per page (and 1000 in total), so walk the pages.
		const nodes: GraphPull[] = [];
		let reviews = 0;
		let after: string | null = null;
		for (let page = 0; page < 10; page++) {
			const res: Response = await fetch("https://api.github.com/graphql", {
				method: "POST",
				headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "Portfolio-App" },
				body: JSON.stringify({
					query: QUERY,
					variables: {
						pulls: `is:pr author:${AUTHOR} ${repoFilter}`,
						reviews: `is:pr reviewed-by:${AUTHOR} -author:${AUTHOR} ${repoFilter}`,
						after,
					},
				}),
				next: { revalidate: 300 }, // 5 minutes
			});
			if (!res.ok) return null; // a missing page would undercount, so show the fallback instead
			const json: GraphResponse = await res.json();
			const pulls = json?.data?.pulls;
			if (!pulls) return null;
			nodes.push(...(pulls.nodes ?? []));
			if (page === 0) reviews = json?.data?.reviews?.issueCount ?? 0;
			if (!pulls.pageInfo?.hasNextPage) break;
			after = pulls.pageInfo.endCursor;
		}
		return summarise(nodes, reviews);
	} catch {
		return null;
	}
}

/**
 * Org logos are served from this site (/api/org-logo, edge-cached) so they reuse the page's connection
 * instead of opening a new one to GitHub's image server, which made them pop in late.
 */
function logoUrl(avatarUrl: string | undefined, owner: string) {
	const id = avatarUrl?.match(/avatars\.githubusercontent\.com\/u\/(\d+)/)?.[1];
	return id ? `/api/org-logo?u=${id}` : `https://github.com/${owner}.png?size=48`;
}

export function summarise(nodes: GraphPull[], reviews: number): OpenSourceStats {
	const projects: UpstreamProject[] = UPSTREAM.map(({ repo, project, org, about }) => {
		const mine = nodes.filter((n) => n.repository?.nameWithOwner?.toLowerCase() === repo.toLowerCase());
		const pulls: Pull[] = mine
			.map((n) => {
				const state: PullState = n.state === "MERGED" ? "merged" : n.state === "OPEN" ? "open" : "closed";
				return {
					repo,
					number: n.number,
					title: n.title,
					url: n.url,
					state,
					date: (n.mergedAt ?? n.createdAt).slice(0, 10),
					additions: n.additions,
					deletions: n.deletions,
					files: n.changedFiles,
					note: NOTES[`${repo}#${n.number}`],
				};
			})
			.sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
		return {
			repo,
			avatar: logoUrl(mine[0]?.repository.owner.avatarUrl, repo.split("/")[0]),
			project,
			org,
			about,
			url: `https://github.com/${repo}`,
			stars: mine[0]?.repository.stargazerCount ?? 0,
			pulls,
			merged: pulls.filter((p) => p.state === "merged").length,
			open: pulls.filter((p) => p.state === "open").length,
		};
	})
		.filter((p) => p.pulls.length > 0)
		.sort((a, b) => b.merged - a.merged || b.open - a.open || b.stars - a.stars);

	const all = projects.flatMap((p) => p.pulls.map((pull) => ({ ...pull, project: p.project, org: p.org })));
	const merged = all.filter((p) => p.state === "merged");
	const latestMerge = [...merged].sort((a, b) => b.date.localeCompare(a.date))[0];

	return {
		projects,
		merged: merged.length,
		open: all.filter((p) => p.state === "open").length,
		closed: all.filter((p) => p.state === "closed").length,
		additions: merged.reduce((sum, p) => sum + p.additions, 0),
		deletions: merged.reduce((sum, p) => sum + p.deletions, 0),
		reviews,
		latestMerge,
	};
}
