import { SectionWrapper } from "@/components/section-wrapper";
import {
  fetchGitHubProfile,
  fetchGitHubRepos,
  fetchContributionData,
  computeLanguageStats,
  getTopRepos,
} from "@/lib/github";
import { GitHubDashboardClient } from "./github-dashboard-client";

export async function GitHubIntelligence() {
  const [profile, repos, contributions] = await Promise.all([
    fetchGitHubProfile(),
    fetchGitHubRepos(),
    fetchContributionData(),
  ]);

  const languageStats = computeLanguageStats(repos);
  const topRepos = getTopRepos(repos, 6);
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  return (
    <SectionWrapper
      id="github"
      label="Open Source"
      title="GitHub Intelligence"
      description="Real-time data from my GitHub profile — not embeds, not screenshots."
    >
      <GitHubDashboardClient
        profile={profile}
        topRepos={topRepos}
        languageStats={languageStats}
        contributions={contributions}
        totalStars={totalStars}
        totalRepos={repos.length}
      />
    </SectionWrapper>
  );
}
