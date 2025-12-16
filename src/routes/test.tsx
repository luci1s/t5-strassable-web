import NavBar from "@/components/NavBar";
import Testnavbar from "@/components/Testnavbar";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "react-day-picker";

export const Route = createFileRoute("/test")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="p-6">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
        Hello "/test"!
      </h1>
      <NavBar />
    </div>
  );
}
