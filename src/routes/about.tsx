import {
  createFileRoute,
  getRouteApi,
  useSearch,
} from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: RouteComponent,
});

function RouteComponent() {
  const strictSearch = useSearch({ from: "/products" });
  const { email } = useSearch({ strict: false });

  if (!email) throw new Error("");

  console.log(email);

  return <div>Hello "/about"!</div>;
}
