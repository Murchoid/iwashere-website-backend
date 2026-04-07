import { 
  fetchRepoStats, 
  fetchLatestRelease, 
  fetchAllReleases, 
  fetchContributors 
} from "../api/github";

import { 
  saveGithubReleaseInfo, 
  saveGithubRepoStat, 
  saveIwashereVersion, 
  saveIwashereContributors 
} from "../controllers/iwashere-info";

export async function syncGitHubData() {
  console.log(`[${new Date().toISOString()}] Starting GitHub data sync...`);
  
  try {
    // 1. Sync repo stats (stars, forks, etc.)
    const stats = await fetchRepoStats();
    if(stats) {
      await saveGithubRepoStat(stats);
      console.log(`Saved repo stats: ${stats.stargazers_count} stars`);
    }
    
    // 2. Sync latest release
    const latestRelease = await fetchLatestRelease();

    if(latestRelease){
    await saveGithubReleaseInfo(latestRelease);
    await saveIwashereVersion(latestRelease.tag_name);
    console.log(`Saved latest release: ${latestRelease.tag_name}`);
    }

    // 3. Sync all releases (for download counts)
    const allReleases = await fetchAllReleases();
    if(allReleases.length > 0) {
      for (const release of allReleases) {
        await saveGithubReleaseInfo(release);
      }
      console.log(`Saved ${allReleases.length} releases`);
    }
    
    // 4. Sync contributors count
    const contributorCount = await fetchContributors();
    if(contributorCount){
      await saveIwashereContributors(contributorCount);
      console.log(`Saved contributors: ${contributorCount}`);
    }
    
    console.log(`[${new Date().toISOString()}] GitHub data sync complete`);
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Sync failed:`, error);
    throw error;
  }
}