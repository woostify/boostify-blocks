import type { CSSObject } from "@emotion/react";
import { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import getResponsiveStyleObject, {
	hasCssValue,
	type ResponsiveCssValue,
} from "./getResponsiveStyleObject";

interface Params {
	padding?: HasResponsive<DimensionSettings>;
	margin?: HasResponsive<DimensionSettings>;
	className: string;
	importantHorizontalMargin?: boolean;
}

const SIDES = {
	top: "Top",
	right: "Right",
	bottom: "Bottom",
	left: "Left",
} as const;

const getPaddingMarginStyles = ({
	className,
	padding,
	margin,
	importantHorizontalMargin = false,
}: Params): CSSObject => {
	const properties: Record<string, ResponsiveCssValue> = {};

	const addSides = (
		type: "padding" | "margin",
		dimension?: HasResponsive<DimensionSettings>,
	) => {
		for (const side of Object.keys(SIDES) as (keyof typeof SIDES)[]) {
			const isHorizontal = side === "left" || side === "right";
			const suffix =
				type === "margin" && isHorizontal && !importantHorizontalMargin
					? ""
					: " !important";
			// Each side inherits on its own: one side can be cleared on a device.
			const getValue = (device: "Desktop" | "Tablet" | "Mobile") => {
				const value = dimension?.[device]?.[side];
				return hasCssValue(value) ? `${value}${suffix}` : undefined;
			};
			properties[`${type}${SIDES[side]}`] = {
				Desktop: getValue("Desktop"),
				Tablet: getValue("Tablet"),
				Mobile: getValue("Mobile"),
			};
		}
	};
	addSides("padding", padding);
	addSides("margin", margin);

	return { [`body ${className}`]: getResponsiveStyleObject(properties) };
};

export default getPaddingMarginStyles;
