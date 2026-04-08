"use client";

import { getUseCaseBySlug } from "@/lib/use-case-data";
import UseCasePage from "@/components/marketing/UseCasePage";

export default function DeveloperClient() {
  const data = getUseCaseBySlug("developer")!;
  return <UseCasePage data={data} />;
}
