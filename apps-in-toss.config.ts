import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "musiczoa",
  permissions: [],
  webView: {
    // 유튜브 영상을 전체화면으로 바꾸지 않고 카드 안에서 재생 (iOS)
    allowsInlineMediaPlayback: true,
    // 다음 곡 자동 재생 / 지난번 곡 이어 듣기가 터치 없이 시작되게
    mediaPlaybackRequiresUserAction: false,
  },
  webBundleDir: "dist",
});
