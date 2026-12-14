import { Global, type CSSObject } from "@emotion/react";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { PriceTextStyle, ProductPriceAttributes } from "./attributes";

type Device = "Desktop" | "Tablet" | "Mobile";

const { media_tablet, media_desktop } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);

function getResponsiveStyles(getRules: (device: Device) => CSSObject): CSSObject {
	return {
		...getRules("Desktop"),
		[`@media (max-width: ${desktop - 1}px)`]: getRules("Tablet"),
		[`@media (max-width: ${tablet - 1}px)`]: getRules("Mobile"),
	};
}

function cssLength(value?: string | number): string | undefined {
	if (value == null || value === "") {
		return undefined;
	}
	return Number.isFinite(Number(value)) ? `${value}px` : String(value);
}

// Gutenberg uses important margin declarations to position blocks in the canvas.
function editorMargin(value?: string | number): string | undefined {
	const length = cssLength(value);
	return length && `${length} !important`;
}

function getPriceStyle(style: PriceTextStyle | undefined, className: string) {
	const typography = style?.typography;
	const color = style?.textColor;
	return [
		typography &&
			getTypographyStyles({
				typography: {
					...typography,
					fontSizes: { Desktop: undefined },
					lineHeight: { Desktop: undefined },
					letterSpacing: { Desktop: undefined },
				},
				className,
			}),
		{
			[className]: getResponsiveStyles((device) => ({
				fontSize: cssLength(typography?.fontSizes?.[device]),
				lineHeight: typography?.lineHeight?.[device] ?? undefined,
				letterSpacing: cssLength(typography?.letterSpacing?.[device]),
			})),
		},
		color &&
			getColorAndGradientStyles({
				textColor: {
					...color,
					colorType:
						color.colorType === "gradient" && color.gradient
							? "gradient"
							: "color",
				},
				className,
			}),
	];
}

export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductPriceAttributes;
}) {
	const selector = `.block-editor-block-list__block.wp-block-boostify-blocks-product-price.${uniqueId}`;
	const price = `${selector} .wcb-product-price__amount`;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				...getPriceStyle(
					attributes.styles_price,
					`${price} .woocommerce-Price-amount:not(del *)`,
				),
				...getPriceStyle(
					attributes.styles_original_price,
					`${price} del .woocommerce-Price-amount`,
				),
				{
					[selector]: getResponsiveStyles((device) => {
						const padding = dimensions?.padding?.[device];
						const margin = dimensions?.margin?.[device];
						return {
							textAlign: attributes.alignment?.[device] || undefined,
							paddingTop: cssLength(padding?.top),
							paddingRight: cssLength(padding?.right),
							paddingBottom: cssLength(padding?.bottom),
							paddingLeft: cssLength(padding?.left),
							marginTop: editorMargin(margin?.top),
							marginRight: editorMargin(margin?.right),
							marginBottom: editorMargin(margin?.bottom),
							marginLeft: editorMargin(margin?.left),
						};
					}),
					[`${price} del`]: getResponsiveStyles((device) => ({
						marginInlineEnd: cssLength(attributes.saleGap?.[device]),
					})),
				},
			]}
		/>
	);
}
