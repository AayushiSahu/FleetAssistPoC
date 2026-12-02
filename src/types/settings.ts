export type SettingsScreenProps = {
  darkMode: boolean;
  notifications: boolean;
  locationServices: boolean;
  language: string;
  onBack: () => void;
  onToggleDarkMode: (value: boolean) => void;
  onToggleNotifications: (value: boolean) => void;
  onToggleLocationServices: (value: boolean) => void;
  onChangeLanguage: (language: string) => void;
};

export type SettingSwitchRowProps = {
  icon: string;
  label: string;
  value: boolean;
  darkMode: boolean;
  onValueChange: (value: boolean) => void;
};

export type SettingActionRowProps = {
  icon: string;
  label: string;
  value?: string;
  darkMode: boolean;
  onPress: () => void;
};
