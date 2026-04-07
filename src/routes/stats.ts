import { Router } from 'express';
import { 
  _gitHubRepoStats, 
  _gitHubRelease, 
  _iwashereVersion, 
  _iwashereNumberOfContributors 
} from "../models/github-info";

const router = Router();


router.get('/stats', async (req, res) => {
  try {
    const stats = await _gitHubRepoStats.findOne().sort({ _id: -1 });
    res.json(stats || {});
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/release/latest', async (req, res) => {
  try {
    const release = await _gitHubRelease.findOne().sort({ published_at: -1 });
    res.json(release || {});
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch latest release' });
  }
});


router.get('/releases', async (req, res) => {
  try {
    const releases = await _gitHubRelease.find().sort({ published_at: -1 });
    res.json(releases);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch releases' });
  }
});


router.get('/downloads/total', async (req, res) => {
  try {
    const releases = await _gitHubRelease.find();
    const totalDownloads = releases.reduce((sum, release) => {
      const releaseDownloads = release.assets?.reduce(
        (assetSum, asset) => assetSum + (asset.download_count || 0), 
        0
      ) || 0;
      return sum + releaseDownloads;
    }, 0);
    res.json({ totalDownloads });
  } catch (err) {
    res.status(500).json({ error: 'Failed to calculate downloads' });
  }
});


router.get('/contributors', async (req, res) => {
  try {
    const contributors = await _iwashereNumberOfContributors.findOne().sort({ _id: -1 });
    res.json({ contributors: contributors?.contributors || 0 });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch contributors' });
  }
});


router.get('/version', async (req, res) => {
  try {
    const version = await _iwashereVersion.findOne().sort({ _id: -1 });
    res.json({ version: version?.version || 'unknown' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch version' });
  }
});

export default router;