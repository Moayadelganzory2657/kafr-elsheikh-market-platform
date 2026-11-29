import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kafreldsheikh.market',
  appName: 'منصة كفر الشيخ',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
