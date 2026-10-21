import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detailed Tech-Stack",
};

export default function TechStackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
