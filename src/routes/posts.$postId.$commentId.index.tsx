import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/$postId/$commentId/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <Link from={Route.fullPath} params={(prev) => ({ ...prev, postId: "5" })}>
        Go To post
      </Link>
    </div>
  );
}
