import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/products/$productId")({
  component: RouteComponent,
});

function RouteComponent() {
  const search = Route.useSearch();

  return (
    <div>
      <pre>{JSON.stringify(search, null, 2)}</pre>
    </div>
  );
}
