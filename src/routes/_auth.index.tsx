import NavBar from "@/components/NavBar";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <NavBar />
      Hello "/index2"!
    </div>
  );
}
