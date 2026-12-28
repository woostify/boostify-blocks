import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { Disabled, ExternalLink, Placeholder, Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useProductBlockId from "../hooks/useProductBlockId";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import { getCompareContext } from "../utils/storeBuilderContext";
import WcbProductCompareButtonPanelContent from "./WcbProductCompareButtonPanelContent";
import WcbProductCompareButtonPanelStyles from "./WcbProductCompareButtonPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductCompareButtonAttributes } from "./types";

const ComparePreview: ComponentType<{
	block: string;
	attributes: Partial<ProductCompareButtonAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyCompare() {
	return (
		<Placeholder
			label={__("Compare Button", "boostify-blocks")}
			instructions={__(
				"Select a preview product to see the button.",
				"boostify-blocks",
			)}
		/>
	);
}

/** Woostify Pro's Compare module stores the list and builds the compare page. */
function CompareDisabled() {
	const compare = getCompareContext();
	return (
		<Placeholder
			label={__("Compare Button", "boostify-blocks")}
			instructions={
				compare?.settingsUrl
					? __(
							"Turn on Compare in Woostify Pro to show this button on your site.",
							"boostify-blocks",
						)
					: __(
							"This button needs the Compare module of Woostify Pro. Nothing is shown on your site without it.",
							"boostify-blocks",
						)
			}
		>
			{compare?.settingsUrl && (
				<ExternalLink href={compare.settingsUrl}>
					{__("Open Compare settings", "boostify-blocks")}
				</ExternalLink>
			)}
		</Placeholder>
	);
}

export default function Edit({
	attributes,
	setAttributes,
	clientId,
	context,
}: BlockEditProps<ProductCompareButtonAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const compareEnabled = Boolean(getCompareContext()?.enabled);
	// Styles are applied in the editor; the server only needs the content settings.
	const {
		appearance,
		showIcon,
		showText,
		iconPosition,
		text,
		activeText,
		alignment,
	} = attributes;
	// The same classes as the server rendered wrapper, which is inside this one.
	const classes = [uniqueId, `wcb-compare-button--${appearance}`];
	if (showIcon && !showText) {
		classes.push("wcb-compare-button--icon-only");
	}
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-compare-button-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductCompareButtonPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductCompareButtonPanelStyles
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			default:
				return <></>;
		}
	}

	let preview = <EmptyCompare />;
	if (!compareEnabled) {
		preview = <CompareDisabled />;
	} else if (loading) {
		preview = <Spinner />;
	} else if (productId) {
		preview = (
			<Disabled>
				<ComparePreview
					key={productId}
					block={metadata.name}
					attributes={{
						appearance,
						showIcon,
						showText,
						iconPosition,
						text,
						activeText,
						alignment,
					}}
					urlQueryArgs={{ post_id: productId }}
					EmptyResponsePlaceholder={EmptyCompare}
				/>
			</Disabled>
		);
	}

	return (
		<MyCacheProvider uniqueKey={clientId}>
			<HOCInspectorControls uniqueId={uniqueId} renderTabPanels={renderTab} />
			<GlobalCss uniqueId={uniqueId} attributes={attributes} />
			<div {...props}>{preview}</div>
		</MyCacheProvider>
	);
}
