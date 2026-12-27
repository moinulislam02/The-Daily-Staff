import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SavedArticlesClient } from "@/components/SavedArticlesClient";

export const metadata: Metadata = {
  title: "Saved Clippings",
  description: "Your locally saved reading list and story clippings on The Daily Staff.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SavedArticlesPage() {
  return (
    <div className="py-6 max-w-4xl">
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Saved Clippings" },
        ]}
      />
      <SavedArticlesClient />
    </div>
  );
}
