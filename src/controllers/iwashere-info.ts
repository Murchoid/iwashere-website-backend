import mongoose from "mongoose";
import { _gitHubRelease, _gitHubRepoStats, _iwashereNumberOfContributors, _iwashereVersion, GitHubRelease, GitHubRepoStats, IwashereContributors, IwashereVersion } from "../models/github-info";


let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("Missing MongoDB connection string. Set MONGODB_URI in your environment.");
  }

  try {
    await mongoose.connect(mongoUri);
    isConnected = true;
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}

export async function saveGithubReleaseInfo(githubReleaseInfo: GitHubRelease) {
    try {
        githubReleaseInfo.id = "releaseInfo"
        const savedInfo = await _gitHubRelease.findOneAndUpdate({id: githubReleaseInfo.id},githubReleaseInfo)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
} 

export async function saveGithubRepoStat(githubRepoStatsInfo: GitHubRepoStats) {
    try {
        githubRepoStatsInfo.id = "stats"
        const savedInfo = await _gitHubRepoStats.findOneAndUpdate({id: githubRepoStatsInfo.id},githubRepoStatsInfo)
        console.log("Saved data: ", savedInfo)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}

export async function saveIwashereVersion(version: string) {
    try {
        let iwasHereVersion: IwashereVersion = {
            id: "version",
            version: version
        }

        const savedInfo = await _iwashereVersion.findOneAndUpdate({id: iwasHereVersion.id},iwasHereVersion)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}

export async function saveIwashereContributors(numOfContributors: number) {
    try {
        let iwashereContributors: IwashereContributors = {
            id: "contributors",
            contributors: numOfContributors
        }

        const savedInfo = await _iwashereNumberOfContributors.findOneAndUpdate({id: iwashereContributors.id}, iwashereContributors)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}