export const appManifest = {
  id: '/',
  name: 'Tech Rahj | Smart Home Expert',
  short_name: 'Tech Rahj',
  description: 'Tech Rahj by Roger Reed: smart-home guidance, contacts and customer resources.',
  lang: 'en-US',
  start_url: '/#home',
  scope: '/',
  display: 'standalone',
  theme_color: '#05080e',
  background_color: '#05080e',
  icons: [{ src: '/favicon.png', sizes: 'any', type: 'image/png', purpose: 'any' }],
  prefer_related_applications: false,
};

export const pwaOptions = {
  strategies: 'injectManifest',
  srcDir: 'src',
  filename: 'sw.js',
  scope: '/',
  registerType: 'prompt',
  injectRegister: false,
  includeAssets: [],
  includeManifestIcons: false,
  manifest: appManifest,
  injectManifest: {
    globPatterns: ['assets/*.{js,css}', 'icons/*.png', 'offline.html'],
    globIgnores: ['**/*.map'],
    maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
    // No app HTML, promotion pages, remote media, or runtime data caches.
  },
  devOptions: { enabled: false },
};
