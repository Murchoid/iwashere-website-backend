import cron from 'node-cron';
import { syncGitHubData } from './workers/github-sync';


export async function initializeScheduler() {

  // Run every 6 hours for testing
  cron.schedule('0 */6 * * *', async () => {
    console.log('Running scheduled GitHub sync...');
    await syncGitHubData();
  });

  // Run once on startup to populate initial data
  await syncGitHubData();

  console.log('Cron scheduler started. Sync will run every 6 hours.');
}
