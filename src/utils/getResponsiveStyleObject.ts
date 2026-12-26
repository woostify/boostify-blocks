import type { CSSObject } from "@emotion/react";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";

type CssValue = string | number | null | undefined;

export interface ResponsiveCssValue {
	Desktop?: CssValue;
	Tablet?: CssValue;
	Mobile?: CssValue;
}

export const hasCssValue = (value: CssValue): value is string | number =>
	value !== undefined && value !== null && value !== "";

const { media_desktop, media_tablet } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const belowDesktop = `(max-width: ${parseInt(media_desktop, 10) - 1}px)`;
const belowTablet = `(max-width: ${parseInt(media_tablet, 10) - 1}px)`;

// Print order matters: the min-width queries must stay in ascending order.
const MEDIA = {
	tabletUp: `@media (min-width: ${media_tablet})`,
	desktopUp: `@media (min-width: ${media_desktop})`,
	belowDesktop: `@media ${belowDesktop}`,
	tabletOnly: `@media (min-width: ${media_tablet}) and ${belowDesktop}`,
	mobileOnly: `@media ${belowTablet}`,
};
type Bucket = "base" | keyof typeof MEDIA;

function getRules({ Desktop, Tablet, Mobile }: ResponsiveCssValue) {
	// A cleared device is saved as "" and inherits from the larger one.
	const tablet = hasCssValue(Tablet) ? Tablet : Desktop;
	const mobile = hasCssValue(Mobile) ? Mobile : tablet;
	const rules: [Bucket, CssValue][] = [];

	if (hasCssValue(Desktop)) {
		rules.push(["base", mobile]);
		if (tablet !== mobile) {
			rules.push(["tabletUp", tablet]);
		}
		if (Desktop !== tablet) {
			rules.push(["desktopUp", Desktop]);
		}
	} else if (!hasCssValue(tablet)) {
		rules.push(["mobileOnly", mobile]);
	} else if (tablet === mobile) {
		// Without a desktop value, smaller devices must not leak upwards.
		rules.push(["belowDesktop", tablet]);
	} else {
		rules.push(["tabletOnly", tablet], ["mobileOnly", mobile]);
	}

	return rules.filter(([, value]) => hasCssValue(value));
}

/**
 * Build the editor CSS of responsive properties, with the same inheritance as
 * WCB_Block_Helper on the frontend.
 */
export default function getResponsiveStyleObject(
	properties: Record<string, ResponsiveCssValue>,
): CSSObject {
	const buckets: Partial<Record<Bucket, Record<string, CssValue>>> = {};
	for (const [property, values] of Object.entries(properties)) {
		for (const [bucket, value] of getRules(values)) {
			buckets[bucket] = { ...buckets[bucket], [property]: value };
		}
	}

	const styles: Record<string, unknown> = { ...buckets.base };
	for (const name of Object.keys(MEDIA) as (keyof typeof MEDIA)[]) {
		if (buckets[name]) {
			styles[MEDIA[name]] = buckets[name];
		}
	}
	return styles as CSSObject;
}
