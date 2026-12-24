import type { Project } from "@/types/project";

export const creativeVideoApp: Project = {
  title: "A video app that kept closing itself",
  slug: "crash-and-performance-fixes-for-a-creative-video-app",
  card: {
    problem: "The app closed almost every time you changed pages, and its homepage was very slow.",
    solutionLabel: "What I did",
    solution:
      "Videos play only while visible, and leftover players are cleaned up when a page closes.",
    result: "The app no longer closes itself when you change pages.",
  },
  type: "Client project",
  category: "Mobile",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Mar – Apr 2026",
  problem:
    "The demo APK crashed on almost every page change, and the homepage was slow enough to freeze my test phone.",
  solution:
    "Videos that play only while visible, player cleanup when a page closes, and cached images.",
  result: "Page-change crashes gone · homepage videos load one by one as you scroll",
  stack: "React Native, Expo, expo-image",
  cover: "none",
  decisions: [
    {
      title: "Limit how many videos play, not which format they use",
      role: "My call",
      context:
        "Every video on the homepage and in the community gallery autoplayed at once, so the phone was decoding many videos at the same time.",
      options: [
        {
          text: "Replace the videos with GIFs: when the lead tested it, the files were larger and the quality dropped",
          chosen: false,
        },
        {
          text: "Play a video only while it's on screen, so one or two are active at a time",
          chosen: true,
        },
      ],
      reason:
        "The root cause was the number of videos playing together, not the file format, so changing the format would have solved nothing. I built an InViewPort component that plays a video when it enters the viewport and stops it when it leaves.",
    },
  ],
  smallerCalls: [
    "The crash came from calling .pause() on a video player that had already been destroyed when the page closed. I cleaned up those calls.",
    "Images moved to expo-image, which has caching.",
    "Homepage videos are forced to volume 0, because sound still came through on Android.",
  ],
  lesson:
    "I'd test performance on a mid-range phone from the start, not only on an emulator. This problem only surfaced once the demo APK was built.",
};
