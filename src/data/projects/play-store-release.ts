import type { Project } from "@/types/project";

export const playStoreRelease: Project = {
  title: "Releasing a padel recording app on Google Play",
  slug: "google-play-release-padel-recording-app",
  card: {
    problem: "The app had to reach users and keep them on the latest version.",
    solution:
      "The Google Play release process and 6 app modules, including video playback and editing.",
    result: "146 downloads, and 83% of devices on the latest version after an update.",
  },
  type: "Client project",
  category: "Mobile",
  role: "Developer at PT Sukses Sistem Nusantara (EstontInc), with a project lead",
  period: "Sep 2025 – Nov 2026",
  problem:
    "Apps had to reach users and keep them on the latest version; a padel app needed recording started by a physical court button.",
  solution:
    "Release pipeline (.aab builds, closed testing, Play Console) and 6 modules: auth, video player, basic video editing, score input, super-admin panel.",
  result: "146 downloads · 83% of devices on the latest version after an update",
  stack: "React Native, Expo / EAS, Play Console",
  cover: "placeholder",
  decisions: [
    {
      title: "Log the production error instead of guessing",
      role: "My call",
      context:
        "After going live, payments were still pointing at the payment gateway's sandbox, so users couldn't buy. The first cause was a missing production environment variable in the build. Weeks later, a different error showed up only in production. Locally everything worked.",
      options: [
        {
          text: "Guess at the cause, rebuild and republish until it goes away",
          chosen: false,
        },
        {
          text: "Ship a build that sends errors to a Discord channel, then read the real production error",
          chosen: true,
        },
      ],
      reason:
        "Each Play Store release goes through review, so every guess costs a day. The log showed the real cause: another build had been made from a machine without the same environment. Since then, variables are registered per environment with eas env, not kept in each developer's local .env.",
    },
    {
      title: "Choose a maintained video library for in-app editing",
      role: "My call, with a correction from the lead",
      context: "Users needed to trim, mute and save a clip to the gallery.",
      options: [
        {
          text: "react-video-trimmer: it turned out to be web-only",
          chosen: false,
        },
        {
          text: "expo-av: deprecated, which the lead pointed out",
          chosen: false,
        },
        {
          text: "expo-video together with expo-video-thumbnails",
          chosen: true,
        },
      ],
      reason:
        "It's maintained and works inside the Expo build we already had, with no ejecting to native code.",
    },
  ],
  lesson:
    "I once lost the password of an Android upload keystore, which blocked an update until a new key was approved. Release credentials now live in a shared, safe place on day one.",
};
