/**
 * The iOS presentation of the library's Sheet, Dialog and NativeSelect:
 * class lists that replace the stock look (gap, padding, colours, shadow,
 * motion) with the task sheet, action menu, alert and List picker from
 * components/tasks.css. The Sheet and Dialog merge them over their own
 * classes (tailwind-merge), so a class here wins over the stock class it
 * conflicts with.
 */

/** The task sheet: Svelte's fly({ y: 500 }) from the bottom edge, at least
 * a 40px card gap above it (the stock max height leaves none without a top
 * inset). */
export const IOS_SHEET = [
	"data-[side=bottom]:max-h-[calc(100dvh_-_max(env(safe-area-inset-top),24px)_-_16px)]",
	"sheet gap-0 bg-background text-[length:inherit] shadow-(--ios-shadow-sheet)",
	"data-[side=bottom]:border-t-0 duration-[260ms] ease-[cubic-bezier(0.33,1,0.68,1)]",
	"data-[side=bottom]:data-starting-style:translate-y-[500px]",
	"data-[side=bottom]:data-ending-style:translate-y-[500px]",
].join(" ");

/** The action menu: grouped buttons over the scrim, fly({ y: 200 }); the
 * spacing is .menu-body inside it, as the Sheet pads the safe-area insets. */
export const IOS_MENU = [
	"z-[55] gap-0 bg-transparent text-[length:inherit] shadow-none",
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

/**
 * The List picker: the library NativeSelect filled like the date and time
 * fields beside it (.picker in tasks.css), without the outline. The class
 * lands on NativeSelect's wrapper, so the fill targets the inner select.
 */
export const IOS_SELECT = [
	"max-w-[60%] [&_select]:rounded-lg [&_select]:border-0",
	"[&_select]:bg-(--ios-field) [&_select]:hover:bg-(--ios-field)",
].join(" ");
