import { redirect } from "next/navigation";

/** The gallery is the project section now; keep old links alive. */
export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ focus?: string }>;
}) {
  const { focus } = await searchParams;
  redirect(focus ? `/gallery?focus=${encodeURIComponent(focus)}` : "/gallery");
}
