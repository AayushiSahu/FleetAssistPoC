export type ProfileScreenProps = {
  username: string;
  email: string;
  darkMode: boolean;
  notificationsEnabled: boolean;
  language: string;
  onBack: () => void;
  onOpenSettings: () => void;
  onSignOut: () => void;
};

export type ProfileRowProps = {
  icon: string;
  label: string;
  value?: string;
  onPress: () => void;
};
