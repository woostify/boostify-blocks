import { CSSProperties } from "react";
import { CSSObject } from "@emotion/react";
import { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import getResponsiveStyleObject, {
	hasCssValue,
	type ResponsiveCssValue,
} from "./getResponsiveStyleObject";

interface Params {
	value?: HasResponsive<string | number | null | undefined>;
	prefix: keyof CSSProperties;
	prefix_2?: keyof CSSProperties;
	prefix_3?: keyof CSSProperties;
	prefix_4?: keyof CSSProperties;
	className: string;
	// If the value already includes a unit, no need to append one.
	hasUnit?: boolean;
	unit?: string;
}

function getStyleObjectFromResponsiveAttr({
	className,
	prefix,
	prefix_2,
	prefix_3,
	prefix_4,
	value,
	hasUnit = true,
	unit,
}: Params): CSSObject {
	if (!value) {
		return {};
	}

	const withUnit = (deviceValue: string | number | null | undefined) =>
		!hasUnit && unit && hasCssValue(deviceValue)
			? `${deviceValue}${unit}`
			: deviceValue;
	const values: ResponsiveCssValue = {
		Desktop: withUnit(value.Desktop),
		Tablet: withUnit(value.Tablet),
		Mobile: withUnit(value.Mobile),
	};

	const properties: Record<string, ResponsiveCssValue> = {};
	for (const property of [prefix, prefix_2, prefix_3, prefix_4]) {
		if (property) {
			properties[property] = values;
		}
	}

	return { [className]: getResponsiveStyleObject(properties) };
}

export default getStyleObjectFromResponsiveAttr;
