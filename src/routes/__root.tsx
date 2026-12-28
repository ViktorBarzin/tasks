import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
	useRouterState,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Toaster } from "@viktorbarzin/ui";
import { colorModeScript } from "@viktorbarzin/ui/mode";
import type { ReactNode } from "react";

import { AppGate } from "#/components/AppGate";
import { Telemetry } from "#/components/Telemetry";
import { ThemeColor } from "#/components/ThemeColor";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import appCss from "../styles.css?url";

interface RouterContext {
	queryClient: QueryClient;
}

/**
 * The document and the app gate. The server renders only this root, as a
 * client-only shell (TSS_SHELL in vite.config.ts): every screen renders from
 * the IndexedDB Replica, and the service worker serves this same shell for
 * every navigation, offline included. Head tags match the Svelte build's
 * app.html (iOS standalone chrome, icons, web manifest); ThemeColor sets the
 * browser's theme colour from the page background.
 */
export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				// maximum-scale=1 avoids iOS zoom traps on focused inputs;
				// viewport-fit=cover exposes the safe-area insets in standalone mode.
				content:
					"width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1",
			},
			{
				name: "description",
				content:
					"Reminders-style tasks for the household, backed by Nextcloud.",
			},
			{ name: "mobile-web-app-capable", content: "yes" },
			{ name: "apple-mobile-web-app-capable", content: "yes" },
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent",
			},
			{ name: "apple-mobile-web-app-title", content: "Tasks" },
			// First-party: the page loads telemetry itself, so the ingress's
			// injection plugin leaves it alone (infra ADR-0041).
			{ name: "analytics", content: "sdk" },
			{ title: "Tasks" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.png?v=2" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
			// vite-plugin-pwa writes the manifest; there is no index.html for it
			// to inject this tag into.
			{ rel: "manifest", href: "/manifest.webmanifest" },
		],
	}),
	shellComponent: RootDocument,
	component: RootLayout,
});

/**
 * Pages that do not need a Connected Account or the Replica: the access
 * pending page and the admin pages (request + approve, ADR-0001). They load
 * through server functions and render outside the app gate.
 */
const UNGATED = ["/pending", "/admin"];

function isUngated(pathname: string): boolean {
	return UNGATED.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
	);
}

function RootLayout() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return (
		<>
			<Telemetry />
			<ThemeColor />
			{isUngated(pathname) ? (
				<Outlet />
			) : (
				<AppGate>
					<Outlet />
				</AppGate>
			)}
		</>
	);
}

/**
 * colorModeScript sets the remembered light or dark choice on <html> before
 * the first paint; suppressHydrationWarning is for that attribute.
 */
function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: the library's constant pre-paint script */}
				<script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
				<HeadContent />
			</head>
			<body>
				<div data-app-root>{children}</div>
				<Toaster />
				{import.meta.env.DEV && (
					<TanStackDevtools
						config={{ position: "bottom-right" }}
						plugins={[
							{
								name: "TanStack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
							TanStackQueryDevtools,
						]}
					/>
				)}
				<Scripts />
			</body>
		</html>
	);
}
