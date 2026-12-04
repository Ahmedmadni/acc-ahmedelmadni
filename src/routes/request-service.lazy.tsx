import { createLazyFileRoute } from "@tanstack/react-router";
import { SubPageShell } from "@/components/SubPageShell";
import { RequestService } from "@/components/home/RequestService";

export const Route = createLazyFileRoute("/request-service")({ component: RequestServiceRoute });

function RequestServiceRoute() {
  const { service } = Route.useSearch();
  return (
    <SubPageShell>{(lang) => <RequestService lang={lang} serviceFromUrl={service} />}</SubPageShell>
  );
}
