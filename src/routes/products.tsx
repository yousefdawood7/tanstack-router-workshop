import {
  createFileRoute,
  Link,
  Outlet,
  retainSearchParams,
  stripSearchParams,
} from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

const defaultValues = {
  page: 1,
  size: 5,
};

export const productSchema = z.object({
  page: z.number().positive().min(1).default(1).catch(1),
  size: z.number().positive().min(5).max(50).default(5).catch(5),
  email: z.string().optional(),
});

export type ProductSchema = z.infer<typeof productSchema>;

export const Route = createFileRoute("/products")({
  component: RouteComponent,

  validateSearch: productSchema,

  search: {
    middlewares: [
      ({ search, next }) => {
        const result = next(search);
        return {
          ...result,
          email: result.email?.toLowerCase(),
        };
      },
      retainSearchParams(["page"]),
      stripSearchParams(defaultValues),
    ],
  },
});

function RouteComponent() {
  const [email, setEmail] = useState("");
  const search = Route.useSearch();

  console.log(search);

  const navigate = Route.useNavigate();

  return (
    <div>
      <Link
        from={Route.fullPath}
        to={Route.to}
        search={(prev) => ({ ...prev, page: prev.page + 1 })}
      >
        Go To Next Page
      </Link>

      <br />

      <Link
        to="/products/$productId"
        className="text-red-500"
        params={{ productId: "1" }}
        search={true}
      >
        Go To First Product
      </Link>
      <br />

      <Link to="/about" className="text-blue-500" search={true}>
        Go To About Page
      </Link>

      <br />

      <input
        type="text"
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => {
          navigate({ search: (prev) => ({ ...prev, email: email }) });
        }}
        className="border border-red-500"
        placeholder="Enter your email"
      />

      <div className="border border-red-500 p-4">
        <Outlet />
      </div>
    </div>
  );
}
