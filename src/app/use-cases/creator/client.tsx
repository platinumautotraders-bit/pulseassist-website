"use client";

import { getUseCaseBySlug } from "@/lib/use-case-data";
import UseCasePage from "@/components/marketing/UseCasePage";

export default function CreatorClient() {
  const data = getUseCaseBySlug("creator")!;
  return <UseCasePage data={data} />;
}
