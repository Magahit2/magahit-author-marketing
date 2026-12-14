import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/how-to-build-an-author-community")({
  beforeLoad: () => {
    throw redirect({ to: "/Beyond-the-Bestseller", replace: true });
  },
});