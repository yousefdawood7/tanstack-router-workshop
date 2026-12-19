import AppLink from "@/components/app-link";
import { Outlet, createRootRoute, linkOptions } from "@tanstack/react-router";

export const pages = linkOptions([
  {
    to: "/",
    label: "Home",
  },
  {
    to: "/settings",
    label: "Settings",
  },
  {
    to: "/about",
    label: "About",
  },
]);

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div>
      <nav>
        <ul className="flex gap-4">
          {pages.map((page) => (
            <li key={page.to}>
              <AppLink to={page.to} activeOptions={{ exact: false }}>
                {page.label}
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border border-red-500">
        <Outlet />
      </div>
    </div>
  );
}
