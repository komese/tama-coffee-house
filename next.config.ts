import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {

  // 廃止した言語（2026-12、ja/enのみに削減）: 旧URLは日本語ページへ恒久リダイレクト
  async redirects() {
    const removedLocales = ['zh-TW', 'ko', 'pt-BR', 'de', 'fr', 'es', 'it', 'th'];
    return removedLocales.flatMap((loc) => [
      { source: `/${loc}`, destination: '/', permanent: true },
      { source: `/${loc}/:path*`, destination: '/:path*', permanent: true },
    ]);
  },
  // 静的アセットのキャッシュヘッダー設定（Edge Requests削減）
  async headers() {
    return [
      {
        // 画像ファイル: 1年間キャッシュ
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // シミュレーター等の静的ファイル
        source: '/simulator/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // SVGアイコン等
        source: '/:path*.svg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
