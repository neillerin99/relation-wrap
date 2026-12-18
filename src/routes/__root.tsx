import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const Route = createRootRoute({
    component: () => (
        <>
            <HeadContent />
            {/* <ThemeProvider> */}
            <main className="min-h-dvh overflow-x-clip">
                <Outlet />
                <TanStackRouterDevtools position="bottom-right" />
            </main>
            {/* </ThemeProvider> */}
        </>
    ),
})