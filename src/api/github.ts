import { GitHubRelease, GitHubRepoStats } from "../models/github-info";

export const fetchRepoStats = async (): Promise<GitHubRepoStats | null> => {
  const response = await fetch('https://api.github.com/repos/Murchoid/iwashere');
  if (!response.ok) {
    if (response.status != 403) { //this might be because of github ratelimit so we ignore it
      throw new Error(`Failed to fetch repo stats: ${response.status}`);
    }
    return null
  }
  return response.json() as Promise<GitHubRepoStats>;
};

export const fetchLatestRelease = async (): Promise<GitHubRelease | null> => {
  const response = await fetch('https://api.github.com/repos/Murchoid/iwashere/releases/latest');
  if (!response.ok) {
    if (response.status != 403) {
      throw new Error(`Failed to fetch repo stats: ${response.status}`);
    }
    return null
  }
  return response.json() as Promise<GitHubRelease>;
};

export const fetchAllReleases = async (): Promise<GitHubRelease[]> => {
  let page = 1;
  let allReleases: GitHubRelease[] = [];
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(
      `https://api.github.com/repos/Murchoid/iwashere/releases?page=${page}&per_page=100`
    );
    if (!response.ok) break;

    const releases = await response.json() as GitHubRelease[];
    if (releases.length === 0) {
      hasMore = false;
    } else {
      allReleases = [...allReleases, ...releases];
      page++;
    }
  }
  return allReleases;
};

export const fetchContributors = async (): Promise<number> => {
  const response = await fetch(
    'https://api.github.com/repos/Murchoid/iwashere/contributors?per_page=1'
  );
  if (!response.ok) return 0;

  const linkHeader = response.headers.get('Link');
  if (linkHeader) {
    const match = linkHeader.match(/page=(\d+)>; rel="last"/);
    if (match) return parseInt(match[1]);
  }

  // Fallback: fetch all contributors
  const allContributors = await fetch(
    'https://api.github.com/repos/Murchoid/iwashere/contributors?per_page=100'
  );
  const contributors = await allContributors.json() as any[];
  return contributors.length;
};

export const fetchLatestVersion = async () => {
  const res = await fetch("https://api.github.com/repos/Murchoid/iwashere/releases/latest")
  if (!res.ok) {
    if (res.status != 403) {
      throw new Error(`Failed to fetch repo stats: ${res.status}`);
    }
    return null
  }
  const data = await res.json()
  return data
}
