import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StitchScreen from "@/app/_components/stitch-screen";
import { getScreenBySlug, stitchScreens } from "@/lib/stitch-screens";

export const dynamicParams = false;

export async function generateStaticParams() {
  return stitchScreens
    .filter((screen) => screen.slug !== "home")
    .map((screen) => ({ slug: screen.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const screen = getScreenBySlug(slug);

  if (!screen) {
    return { title: "Not Found" };
  }

  return { title: screen.title };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const screen = getScreenBySlug(slug);

  if (!screen || screen.slug === "home") {
    notFound();
  }

  return <StitchScreen slug={slug} />;
}
