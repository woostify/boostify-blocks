import { CSSObject } from "@emotion/react";
import { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import { loadGoogleFont } from "./font";
import getResponsiveStyleObject from "./getResponsiveStyleObject";

export type TypographyDeviceType = "Desktop" | "Tablet" | "Mobile";

interface Params {
	typography: MyTypographyControlData;
	className: string;
	deviceType?: TypographyDeviceType | null;
}

const pickDefined = <T,>(...values: (T | undefined | null)[]): T | undefined =>
	values.find((v): v is T => v !== undefined && v !== null && v !== "");

const pickDeviceTypographyValue = <T,>(
	deviceType: TypographyDeviceType,
	mobile: T | undefined,
	tablet: T | undefined,
	desktop: T | undefined
): T | undefined => {
	if (deviceType === "Mobile") {
		return pickDefined(mobile, tablet, desktop);
	}
	if (deviceType === "Tablet") {
		return pickDefined(tablet, desktop, mobile);
	}
	return pickDefined(desktop, tablet, mobile);
};

const getTypographyStyles = ({
	typography,
	className,
	deviceType,
}: Params): CSSObject => {
	if (!typography || !className) {
		return {};
	}
	const {
		appearance,
		fontFamily,
		fontSizes,
		letterSpacing,
		lineHeight,
		textDecoration,
		textTransform,
	} = typography;

	const effectiveFontFamily =
		fontFamily && fontFamily !== "Default" ? fontFamily : undefined;

	if (effectiveFontFamily) {
		loadGoogleFont(effectiveFontFamily);
	}

	//
	const fontSize_Desktop = fontSizes?.Desktop;
	const fontSize_Tablet = fontSizes?.Tablet || fontSize_Desktop;
	const fontSize_Mobile = fontSizes?.Mobile || fontSize_Tablet;
	//
	const lineHeight_Desktop = lineHeight?.Desktop;
	const lineHeight_Tablet = lineHeight?.Tablet || lineHeight_Desktop;
	const lineHeight_Mobile = lineHeight?.Mobile || lineHeight_Tablet;
	//
	const letterSpacing_Desktop = letterSpacing?.Desktop;
	const letterSpacing_Tablet = letterSpacing?.Tablet || letterSpacing_Desktop;
	const letterSpacing_Mobile = letterSpacing?.Mobile || letterSpacing_Tablet;
	//

	const isDefaultAppearance =
		!appearance?.key ||
		appearance?.key === "default" ||
		appearance?.name?.toLowerCase() === "default";
	const fontWeight = isDefaultAppearance
		? undefined
		: appearance?.style?.fontWeight;
	const fontStyle = isDefaultAppearance
		? undefined
		: appearance?.style?.fontStyle;

	const baseStyles = {
		fontFamily: effectiveFontFamily,
		fontWeight: fontWeight,
		fontStyle: fontStyle,
		textDecoration,
		textTransform,
	};

	if (deviceType) {
		return {
			[`${className}`]: {
				...baseStyles,
				fontSize: pickDeviceTypographyValue(
					deviceType,
					fontSize_Mobile,
					fontSize_Tablet,
					fontSize_Desktop
				),
				lineHeight: pickDeviceTypographyValue(
					deviceType,
					lineHeight_Mobile,
					lineHeight_Tablet,
					lineHeight_Desktop
				),
				letterSpacing: pickDeviceTypographyValue(
					deviceType,
					letterSpacing_Mobile,
					letterSpacing_Tablet,
					letterSpacing_Desktop
				),
			},
		};
	}

	return {
		[`${className}`]: {
			...baseStyles,
			...getResponsiveStyleObject({
				fontSize: {
					Desktop: fontSize_Desktop,
					Tablet: fontSize_Tablet,
					Mobile: fontSize_Mobile,
				},
				lineHeight: {
					Desktop: lineHeight_Desktop,
					Tablet: lineHeight_Tablet,
					Mobile: lineHeight_Mobile,
				},
				letterSpacing: {
					Desktop: letterSpacing_Desktop,
					Tablet: letterSpacing_Tablet,
					Mobile: letterSpacing_Mobile,
				},
			}),
		} as CSSObject,
	};
};

export default getTypographyStyles;
