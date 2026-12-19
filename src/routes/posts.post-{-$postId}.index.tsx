import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/post-{-$postId}/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { postId } = Route.useParams();

  console.log(postId);

  return <div>Post: {postId}</div>;
}

//! configs/conf-filename.json

//! configs.conf-{$filename}[.]json.tsx
