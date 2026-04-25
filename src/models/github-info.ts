import mongoose, { model, Schema } from "mongoose";

export interface ReleaseAsset {
    id: string;
    name: string;
    browser_download_url: string;
    content_type: string;
    download_count: number;
}


export interface GitHubRelease {
    id: string;
    tag_name: string;
    name: string;
    published_at: string;
    assets: ReleaseAsset[];
}


export interface GitHubRepoStats {
    id: string;
    stargazers_count: number;
    forks_count: number;
    subscribers_count: number;
    open_issues_count: number;
}

export interface IwashereContributors {
    id: string;
    contributors: number;
}

export interface IwashereVersion {
    id: string;
    version: string;
}


const gitHubRelease = new Schema({
    id: String,
    tag_name: String,
    name: String,
    published_at: String,
    assets: [{
        name: String,
        browser_download_url: String,
        content_type: String,
        download_count: Number,
    }]
});



const gitHubRepoStats = new Schema({
    id: String,
    stargazers_count: Number,
    forks_count: Number,
    subscribers_count: Number,
    open_issues_count: Number,
});



const iwashereVersion = new Schema({
    id: String,
    version: String,
});

const iwashereNumberOfContributors = new Schema({
    id: String,
    contributors: Number,
});


export const _gitHubRelease = model('GithubRelease', gitHubRelease)

export const _gitHubRepoStats = model('GithubRepoStats', gitHubRepoStats)

export const _iwashereVersion = model('IwashereVersion', iwashereVersion)

export const _iwashereNumberOfContributors = model('iwashereNOC', iwashereNumberOfContributors)
