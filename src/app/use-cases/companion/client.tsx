"use client";

import { getUseCaseBySlug } from "@/lib/use-case-data";
import UseCasePage from "@/components/marketing/UseCasePage";

export default function CompanionClient() {
  const data = getUseCaseBySlug("companion")!;
  return <UseCasePage data={data} />;
}
