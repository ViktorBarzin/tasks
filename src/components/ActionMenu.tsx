import { Sheet, SheetContent, SheetTitle } from "@viktorbarzin/ui";

import { IOS_MENU } from "./iosOverlay";

export interface MenuAction {
	label: string;
	danger?: boolean;
	/** Radio-style rows (Sort By): ✓ marks the current choice. */
	checked?: boolean;
	action: () => void;
}

interface ActionMenuProps {
	open: boolean;
	title?: string;
	actions: MenuAction[];
	onClose: () => void;
}

/** iOS action sheet: the per-list "…" menu and its Sort By picker. */
export function ActionMenu({
	open,
	title = "",
	actions,
	onClose,
}: ActionMenuProps) {
	function run(a: MenuAction): void {
		onClose();
		a.action();
	}

	return (
		<Sheet open={open} onOpenChange={(next) => !next && onClose()}>
			<SheetContent
				side="bottom"
				showCloseButton={false}
				initialFocus={false}
				className={IOS_MENU}
				role="menu"
			>
				<SheetTitle className="sr-only">{title || "Options"}</SheetTitle>
				<div className="menu-body">
					<div className="menu-group">
						{title && <div className="menu-title">{title}</div>}
						{actions.map((a) => {
							const className = a.danger ? "menu-item danger" : "menu-item";
							return a.checked === undefined ? (
								<button
									type="button"
									key={a.label}
									className={className}
									onClick={() => run(a)}
								>
									{a.label}
								</button>
							) : (
								<button
									type="button"
									key={a.label}
									className={className}
									role="menuitemradio"
									aria-checked={a.checked}
									onClick={() => run(a)}
								>
									<span className="tick" aria-hidden="true">
										{a.checked ? "✓" : ""}
									</span>
									{a.label}
								</button>
							);
						})}
					</div>
					<div className="menu-group">
						<button
							type="button"
							className="menu-item cancel"
							onClick={onClose}
						>
							Cancel
						</button>
					</div>
				</div>
			</SheetContent>
		</Sheet>
	);
}
