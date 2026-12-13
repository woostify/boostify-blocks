import { Global, type CSSObject } from "@emotion/react";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getTypographyStyles, {
	type TypographyDeviceType,
} from "../utils/getTypographyStyles";
import type { ProductCategoriesAttributes } from "./attributes";

const { media_desktop, media_tablet } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);
const sides = ["top", "right", "bottom", "left"] as const;

// Use the same desktop-first cascade as the PHP style generator.
function responsive(
	rules: (device: TypographyDeviceType) => CSSObject,
): CSSObject {
	return {
		...rules("Desktop"),
		[`@media (max-width: ${desktop - 1}px)`]: rules("Tablet"),
		[`@media (max-width: ${tablet - 1}px)`]: rules("Mobile"),
	};
}

function cssLength(value?: string | number) {
	if (value == null || value === "") {
		return undefined;
	}
	return Number.isFinite(Number(value)) ? `${value}px` : String(value);
}

export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductCategoriesAttributes;
}) {
	const wrapper = `.block-editor-block-list__block.wp-block-boostify-blocks-product-categories.${uniqueId}`;
	const terms = `${wrapper} .wcb-product-categories__terms`;
	const link = `${terms} a`;
	const text = `${terms}, ${link}`;
	const { alignment, typography, textColor, linkColor, styles_dimensions } =
		attributes;

	return (
		<Global
			styles={[
				typography &&
					getTypographyStyles({
						className: text,
						typography: {
							...typography,
							fontSizes: { Desktop: undefined },
							lineHeight: { Desktop: undefined },
							letterSpacing: { Desktop: undefined },
						},
					}),
				{
					[wrapper]: responsive((device) => {
						const rules: CSSObject = {
							textAlign: alignment?.[device] || undefined,
						};
						const dimensions = styles_dimensions?.dimension;
						for (const side of sides) {
							const margin = cssLength(dimensions?.margin?.[device]?.[side]);
							rules[`padding-${side}`] = cssLength(
								dimensions?.padding?.[device]?.[side],
							);
							// Gutenberg gives layout margins priority in the canvas.
							rules[`margin-${side}`] = margin && `${margin} !important`;
						}
						return rules;
					}),
					[text]: responsive((device) => ({
						fontSize: cssLength(typography?.fontSizes?.[device]),
						letterSpacing: cssLength(typography?.letterSpacing?.[device]),
						lineHeight: typography?.lineHeight?.[device],
					})),
					[terms]: { color: textColor },
					[link]: { color: linkColor?.Normal?.color },
					[`${link}:is(:hover, :focus-visible)`]: {
						color: linkColor?.Hover?.color,
					},
				},
			]}
		/>
	);
}
