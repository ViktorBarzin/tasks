import { useColorMode } from "@viktorbarzin/ui/mode";
import { useEffect, useState } from "react";

/**
 * The browser's theme colour (Safari's tab bar, Android's status bar): the
 * page background in the mode the page is drawn in, read from the theme so
 * it follows a person's light or dark choice as well as the device. React
 * hoists the <meta> into <head>.
 */
export function ThemeColor() {
	const { resolved } = useColorMode();
	const [color, setColor] = useState<string>();
	useEffect(() => {
		// `resolved` is the trigger: the computed colour changes with the mode.
		void resolved;
		setColor(getComputedStyle(document.body).backgroundColor);
	}, [resolved]);
	return color ? <meta name="theme-color" content={color} /> : null;
}
