import {Outlet, createRootRouteWithContext} from '@tanstack/react-router'
import type {AuthContext} from "@/providers/auth.tsx";

interface RouterContexts {
    auth: AuthContext
}

export const Route = createRootRouteWithContext<RouterContexts>()({
  component: () => (
    <>
      <Outlet />
    </>
  ),
})
