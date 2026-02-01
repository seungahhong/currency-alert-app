import { getFullRateData } from '../api/exchangeRate';
import { loadAlerts, saveAlerts } from '../storage/settings';
import { scheduleNotification } from './notifications';

export const checkAlertsAndNotify = async (): Promise<boolean> => {
    try {
        const alerts = await loadAlerts();
        const activeAlerts = alerts.filter(a => a.isEnabled);

        if (activeAlerts.length === 0) {
            console.log('[AlertLogic] No active alerts.');
            return false;
        }

        const rateData = await getFullRateData();
        if (!rateData || !rateData.rates) {
            console.log('[AlertLogic] Failed to fetch rates.');
            return false;
        }

        let hasNewData = false;
        let alertsUpdated = false;

        const updatedAlerts = alerts.map(alert => {
            if (!alert.isEnabled) return alert;

            // Check if both KRW and the target currency rates are available
            if (!rateData.rates['KRW'] || !rateData.rates[alert.currency]) return alert;

            // Calculate rate in KRW
            const currentRate = rateData.rates['KRW'] / rateData.rates[alert.currency];

            const min = parseFloat(alert.minThreshold);
            const max = parseFloat(alert.maxThreshold);

            let shouldNotify = false;
            let inThreshold = false;

            if (currentRate <= min) {
                inThreshold = true;
                if (alert.lastNotifiedRate !== currentRate) {
                    scheduleNotification(
                        `환율 알림 (${alert.currency})`,
                        `${alert.currency} 환율(${currentRate.toLocaleString(undefined, { maximumFractionDigits: 2 })} KRW)이 설정한 최저가(${min.toLocaleString()} KRW) 이하입니다!`
                    );
                    shouldNotify = true;
                    hasNewData = true;
                }
            } else if (currentRate >= max) {
                inThreshold = true;
                if (alert.lastNotifiedRate !== currentRate) {
                    scheduleNotification(
                        `환율 알림 (${alert.currency})`,
                        `${alert.currency} 환율(${currentRate.toLocaleString(undefined, { maximumFractionDigits: 2 })} KRW)이 설정한 최고가(${max.toLocaleString()} KRW) 이상입니다!`
                    );
                    shouldNotify = true;
                    hasNewData = true;
                }
            }

            if (shouldNotify) {
                alertsUpdated = true;
                return { ...alert, lastNotifiedRate: currentRate };
            }

            // If it's No Longer in threshold, clear lastNotifiedRate so we can notify again on re-entry
            if (!inThreshold && alert.lastNotifiedRate !== undefined) {
                alertsUpdated = true;
                return { ...alert, lastNotifiedRate: undefined };
            }

            return alert;
        });

        if (alertsUpdated) {
            await saveAlerts(updatedAlerts);
        }

        return hasNewData;
    } catch (error) {
        console.error('[AlertLogic] Error:', error);
        return false;
    }
};
