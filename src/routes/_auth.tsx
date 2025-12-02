import NavBar from "@/components/NavBar";
import { createFileRoute } from "@tanstack/react-router";
import { Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
  /* beforeLoad: ({ context, location }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }
  }, */
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <>
      {/*⬇️ J'ai ajouté ça ici pcq _auth.tsx est juste un layout qui wrap tout. Cependant, est ce que le nom "_auth" reste pertinant ? 🤔 */}
      <NavBar />
      <Outlet />
    </>
  );
}
