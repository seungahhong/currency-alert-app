import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';
import { checkAlertsAndNotify } from '../utils/alertLogic';

export const BACKGROUND_FETCH_TASK = 'background-fetch-currency-rate';

TaskManager.defineTask(BACKGROUND_FETCH_TASK, async () => {
    const now = new Date().toISOString();
    console.log(`[BackgroundFetch] Task started at ${now}`);

    const hasNewData = await checkAlertsAndNotify();
    return hasNewData ? BackgroundFetch.BackgroundFetchResult.NewData : BackgroundFetch.BackgroundFetchResult.NoData;
});

export async function registerBackgroundFetchAsync() {
    return BackgroundFetch.registerTaskAsync(BACKGROUND_FETCH_TASK, {
        minimumInterval: 60 * 30, // 30 minutes
        stopOnTerminate: false, // android only,
        startOnBoot: true, // android only
    });
}

export async function unregisterBackgroundFetchAsync() {
    return BackgroundFetch.unregisterTaskAsync(BACKGROUND_FETCH_TASK);
}
