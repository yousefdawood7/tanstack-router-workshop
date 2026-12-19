import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/configs/conf-{$filename}.json")({
  component: RouteComponent,
});

function RouteComponent() {
  const { filename } = Route.useParams();

  return <div>Hello "/configs/conf-{filename}.json"!</div>;
}
