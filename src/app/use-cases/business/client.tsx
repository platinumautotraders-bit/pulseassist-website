"use client";

import { getUseCaseBySlug } from "@/lib/use-case-data";
import UseCasePage from "@/components/marketing/UseCasePage";

export default function BusinessClient() {
  const data = getUseCaseBySlug("business")!;
  return <UseCasePage data={data} />;
}
