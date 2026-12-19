import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/language/$/$langId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { _splat, langId } = Route.useParams();
  console.log(_splat, langId);

  return <Link to="." />;
}
