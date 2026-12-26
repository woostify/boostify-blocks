import { __, sprintf } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { Placeholder, Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import apiFetch from "@wordpress/api-fetch";
import { addQueryArgs } from "@wordpress/url";
import React, { useEffect, useState, FC, useRef, useCallback } from "react";
import { WcbAttrs } from "./attributes";
import HOCInspectorControls, {
	InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import { EditProps } from "../block-container/Edit";
import GlobalCss from "./GlobalCss";
import useSetBlockPanelInfo from "../hooks/useSetBlockPanelInfo";
import AdvancePanelCommon from "../components/AdvancePanelCommon";
import MyCacheProvider from "../components/MyCacheProvider";
import converUniqueIdToAnphaKey from "../utils/converUniqueIdToAnphaKey";
import { WcbAttrsForSave } from "./Save";
import WcbProductImagesPanelGeneral, {
	WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO,
} from "./WcbProductImagesPanelGeneral";
import WcbProductImagesPanel_StyleImage from "./WcbProductImagesPanel_StyleImage";
import WcbProductImagesPanel_StyleThumbnail from "./WcbProductImagesPanel_StyleThumbnail";
import WcbProductImagesPanel_StyleDimension from "./WcbProductImagesPanel_StyleDimension";
import Preview, { ProductImagesPreviewProduct } from "./Preview";
import "./editor.scss";

const Edit: FC<EditProps<WcbAttrs>> = (props) => {
	const { attributes, setAttributes, clientId } = props;
	const ref = useRef<HTMLDivElement>(null);
	const {
		uniqueId,
		general_images,
		style_image,
		style_thumbnail,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	} = attributes;

	const general = { ...WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO, ...general_images };

	const {
		tabIsOpen,
		tabAdvancesIsPanelOpen,
		tabGeneralIsPanelOpen,
		tabStylesIsPanelOpen,
		handleTogglePanel,
	} = useSetBlockPanelInfo(uniqueId);

	const wrapBlockProps = useBlockProps({ ref });
	const UNIQUE_ID = wrapBlockProps.id;
	useEffect(() => {
		setAttributes({ uniqueId: converUniqueIdToAnphaKey(UNIQUE_ID) });
	}, [UNIQUE_ID]);

	// ---------------- Preview product: "Preview product" of the Store Builder template sidebar.
	const previewProductId: number = useSelect((select: any) => {
		const meta = select("core/editor")?.getEditedPostAttribute?.("meta");
		return Number(meta?._wst_settings?.preview_product_id) || 0;
	}, []);

	const [product, setProduct] = useState<ProductImagesPreviewProduct | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let isActive = true;
		setIsLoading(true);
		apiFetch<{ product: ProductImagesPreviewProduct | null }>({
			path: addQueryArgs("/boostify-blocks/v1/product-images", {
				product_id: previewProductId,
			}),
		})
			.then((response) => {
				if (isActive) {
					setProduct(response?.product || null);
				}
			})
			.catch(() => {
				if (isActive) {
					setProduct(null);
				}
			})
			.finally(() => {
				if (isActive) {
					setIsLoading(false);
				}
			});
		return () => {
			isActive = false;
		};
	}, [previewProductId]);

	// ---------------- Inspector panels.
	const renderTabBodyPanels = (tab: InspectorControlsTabs[number]) => {
		switch (tab.name) {
			case "General":
				return (
					<WcbProductImagesPanelGeneral
						panelData={general}
						setAttr__={(data) => setAttributes({ general_images: data })}
						onToggle={() => handleTogglePanel("General", "Gallery", true)}
						initialOpen={
							tabGeneralIsPanelOpen === "Gallery" ||
							tabGeneralIsPanelOpen === "first"
						}
						opened={tabGeneralIsPanelOpen === "Gallery" || undefined}
					/>
				);
			case "Styles":
				return (
					<>
						<WcbProductImagesPanel_StyleImage
							panelData={style_image}
							setAttr__={(data) => setAttributes({ style_image: data })}
							onToggle={() => handleTogglePanel("Styles", "_StyleImage", true)}
							initialOpen={
								tabStylesIsPanelOpen === "_StyleImage" ||
								tabStylesIsPanelOpen === "first"
							}
							opened={tabStylesIsPanelOpen === "_StyleImage" || undefined}
						/>
						{(general.layout === "vertical" || general.layout === "horizontal") && (
							<WcbProductImagesPanel_StyleThumbnail
								panelData={style_thumbnail}
								setAttr__={(data) => setAttributes({ style_thumbnail: data })}
								onToggle={() => handleTogglePanel("Styles", "_StyleThumbnail")}
								initialOpen={tabStylesIsPanelOpen === "_StyleThumbnail"}
								opened={tabStylesIsPanelOpen === "_StyleThumbnail" || undefined}
							/>
						)}
						<WcbProductImagesPanel_StyleDimension
							panelData={style_dimension}
							setAttr__={(data) => setAttributes({ style_dimension: data })}
							onToggle={() => handleTogglePanel("Styles", "_StyleDimension")}
							initialOpen={tabStylesIsPanelOpen === "_StyleDimension"}
							opened={tabStylesIsPanelOpen === "_StyleDimension" || undefined}
						/>
					</>
				);
			case "Advances":
				return (
					<AdvancePanelCommon
						advance_motionEffect={advance_motionEffect}
						advance_responsiveCondition={advance_responsiveCondition}
						advance_zIndex={advance_zIndex}
						handleTogglePanel={handleTogglePanel}
						setAttributes={setAttributes}
						tabAdvancesIsPanelOpen={tabAdvancesIsPanelOpen}
					/>
				);
			default:
				return <div></div>;
		}
	};

	const getAttrsForSave = useCallback(
		(): WcbAttrsForSave => ({
			uniqueId,
			general_images,
			style_image,
			style_thumbnail,
			style_dimension,
			advance_responsiveCondition,
			advance_zIndex,
			advance_motionEffect,
		}),
		[
			uniqueId,
			general_images,
			style_image,
			style_thumbnail,
			style_dimension,
			advance_responsiveCondition,
			advance_zIndex,
			advance_motionEffect,
		]
	);

	const renderContent = () => {
		if (isLoading) {
			return (
				<Placeholder label={__("Product Images", "boostify-blocks")}>
					<Spinner />
				</Placeholder>
			);
		}
		if (!product) {
			return (
				<Placeholder
					icon="format-gallery"
					label={__("Product Images", "boostify-blocks")}
					instructions={__(
						"Shows the images of the current product. Add a published product to preview it here.",
						"boostify-blocks"
					)}
				/>
			);
		}
		return (
			<>
				<Preview layout={general.layout} product={product} />
				<p className="wcb-product-images-preview__note">
					{sprintf(
						/* translators: %s: product name */
						__("Preview: %s", "boostify-blocks"),
						product.name
					)}
				</p>
			</>
		);
	};

	return (
		<MyCacheProvider uniqueKey={clientId}>
			<div
				{...wrapBlockProps}
				className={`${wrapBlockProps?.className} wcb-product-images__wrap ${uniqueId}`}
				data-uniqueid={uniqueId}
			>
				<HOCInspectorControls
					uniqueId={uniqueId}
					tabDefaultActive={tabIsOpen}
					renderTabPanels={renderTabBodyPanels}
				/>
				<GlobalCss {...getAttrsForSave()} />
				{renderContent()}
			</div>
		</MyCacheProvider>
	);
};

export default Edit;
