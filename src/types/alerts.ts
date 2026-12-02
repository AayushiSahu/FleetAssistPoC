import type { AlertSeverity, FleetAlert } from '../data/alerts';

export type AlertsScreenProps = {
  alerts: FleetAlert[];
  onBack: () => void;
};

export type AlertFilter = 'All' | AlertSeverity;
