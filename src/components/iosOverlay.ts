/**
 * The iOS presentation of the library's Sheet and Dialog: class lists that
 * replace the stock panel look (gap, padding, colours, shadow, motion) with
 * the task sheet, action menu and alert from components/tasks.css. The
 * Sheet and Dialog merge them over their own classes (tailwind-merge), so a
 * class here wins over the stock class it conflicts with.
 */

/** The task sheet: Svelte's fly({ y: 500 }) from the bottom edge. */
export const IOS_SHEET = [
	"sheet gap-0 bg-background text-[length:inherit] shadow-(--ios-shadow-sheet)",
	"data-[side=bottom]:border-t-0 duration-[260ms] ease-[cubic-bezier(0.33,1,0.68,1)]",
	"data-[side=bottom]:data-starting-style:translate-y-[500px]",
	"data-[side=bottom]:data-ending-style:translate-y-[500px]",
].join(" ");

/** The action menu: grouped buttons over the scrim, fly({ y: 200 }). */
export const IOS_MENU = [
	"menu-sheet z-[55] gap-2 bg-transparent text-[length:inherit] shadow-none",
	"data-[side=bottom]:border-t-0 duration-[220ms] ease-[cubic-bezier(0.33,1,0.68,1)]",
	"data-[side=bottom]:data-starting-style:translate-y-[200px]",
	"data-[side=bottom]:data-ending-style:translate-y-[200px]",
].join(" ");

/** The alert: a centred 280px card, scale({ start: 1.08 }). */
export const IOS_ALERT = [
	"alert z-60 block w-[min(280px,calc(100%-48px))] max-w-none sm:max-w-none",
	"gap-0 rounded-[14px] bg-card p-0 text-[length:inherit] ring-0",
	"shadow-(--ios-shadow-alert) duration-[180ms] data-open:zoom-in-108 data-closed:zoom-out-108",
].join(" ");
