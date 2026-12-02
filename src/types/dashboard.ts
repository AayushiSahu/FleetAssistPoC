export type DashboardScreenProps = {
  username: string;
  onOpenDrivers: () => void;
  onOpenVehicles: () => void;
  onOpenTrips: () => void;
  onOpenAlerts: () => void;
  onOpenMap: () => void;
  onOpenProfile: () => void;
};

export type SummaryCardProps = {
  label: string;
  value: string;
  icon: string;
  tint: string;
  markerColor: string;
  onPress?: () => void;
};
