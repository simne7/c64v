import { ClientOnly } from "@/app/client";

export function generateStaticParams() {
  return [{ slug: [""] }];
}

export default async function Page() {
  return <ClientOnly />;
}
