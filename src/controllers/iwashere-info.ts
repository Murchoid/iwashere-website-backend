import mongoose from "mongoose";
import { _gitHubRelease, _gitHubRepoStats, _iwashereNumberOfContributors, _iwashereVersion, GitHubRelease, GitHubRepoStats } from "../models/github-info";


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
        const savedInfo = await _gitHubRelease.findOneAndUpdate(githubReleaseInfo)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
} 

export async function saveGithubRepoStat(githubRepoStatsInfo: GitHubRepoStats) {
    try {
        const savedInfo = await _gitHubRepoStats.findOneAndUpdate(githubRepoStatsInfo)
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}

export async function saveIwashereVersion(iwasHereVersion: string) {
    try {
        const savedInfo = await _iwashereVersion.findOneAndUpdate({version: iwasHereVersion})
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}

export async function saveIwashereContributors(iwashereContributors: number) {
    try {
        const savedInfo = await _iwashereNumberOfContributors.findOneAndUpdate({contributors: iwashereContributors})
        return savedInfo
    } catch (err) {
        console.log(err)
    }
}