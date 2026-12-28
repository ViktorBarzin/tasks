/** Deterministic iOS-palette color per List id (Reminders gives lists colors;
 * CalDAV has one server-side but the contract doesn't carry it — hash instead
 * so each List keeps a stable hue everywhere). The colours are CSS variables
 * set in src/theme.css. */
const PALETTE = [
	"var(--list-red)",
	"var(--list-orange)",
	"var(--list-yellow)",
	"var(--list-green)",
	"var(--list-teal)",
	"var(--list-blue)",
	"var(--list-indigo)",
	"var(--list-purple)",
	"var(--list-pink)",
	"var(--list-brown)",
];

export function listColor(id: string): string {
	let hash = 0;
	for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
	return PALETTE[Math.abs(hash) % PALETTE.length] as string;
}
