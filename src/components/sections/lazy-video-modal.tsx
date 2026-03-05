"use client";

import dynamic from "next/dynamic";

const VideoModal = dynamic(() => import("@/components/sections/video-modal").then((module) => module.VideoModal), {
  ssr: false,
  loading: () => <span className="inline-flex h-14 items-center">Loading player...</span>,
});

export function LazyVideoModal() {
  return <VideoModal />;
}
