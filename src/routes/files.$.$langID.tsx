import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/files/$/$langID")({
  component: RouteComponent,
});

function RouteComponent() {
  const { _splat, langID } = Route.useParams();

  console.log(_splat, langID);

  return <div>$: {_splat}</div>;
}
