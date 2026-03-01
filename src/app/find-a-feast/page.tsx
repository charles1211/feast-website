import type { Metadata } from "next";
import { FeastLocatorPage } from "./FeastLocatorPage";

export const metadata: Metadata = {
  title: "Find a Feast",
  description: "Find a Feast gathering near you — 300+ locations across the Philippines and worldwide.",
};

export default function FindAFeastPage() {
  return <FeastLocatorPage />;
}
