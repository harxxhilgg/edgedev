import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume - Professional CV",
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
