import { __ } from "@wordpress/i18n";
import React, { FC } from "react";
import { ProductImagesLayout } from "./WcbProductImagesPanelGeneral";

/** Product data returned by GET /boostify-blocks/v1/product-images. */
export interface ProductImagesPreviewImage {
	id: number;
	src: string;
	thumb: string;
	alt: string;
	hasVideo: boolean;
}

export interface ProductImagesPreviewProduct {
	id: number;
	name: string;
	onSale: boolean;
	inStock: boolean;
	images: ProductImagesPreviewImage[];
}

const PlayIcon: FC = () => (
	<span className="wcb-product-images-preview__play" aria-hidden="true">
		<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
			<path d="M8 5v14l11-7z" />
		</svg>
	</span>
);

interface Props {
	layout: ProductImagesLayout;
	product: ProductImagesPreviewProduct;
}

/**
 * Static editor preview of the Woostify gallery layouts. The frontend uses the
 * theme's markup and scripts (slider, zoom, lightbox), which do not run in the
 * editor.
 */
const Preview: FC<Props> = ({ layout, product }) => {
	const images = product.images.length ? product.images : [];
	const hasThumbs = images.length > 1;
	const withThumbs = hasThumbs && (layout === "vertical" || layout === "horizontal");
	const mainImages = withThumbs || layout === "vertical" || layout === "horizontal" ? images.slice(0, 1) : images;

	return (
		<div
			className={`wcb-product-images-preview wcb-product-images-preview--${layout} ${
				withThumbs ? "has-thumbnails" : ""
			}`}
		>
			<div className="wcb-product-images-preview__main">
				{mainImages.map((image, index) => (
					<figure className="wcb-product-images-preview__item" key={`${image.id}-${index}`}>
						<img src={image.src} alt={image.alt} />
						{image.hasVideo && <PlayIcon />}
					</figure>
				))}
				{product.onSale && (
					<span className="wcb-product-images-preview__badge">
						{__("Sale!", "boostify-blocks")}
					</span>
				)}
				{!product.inStock && (
					<span className="wcb-product-images-preview__badge is-out-of-stock">
						{__("Out of stock", "boostify-blocks")}
					</span>
				)}
			</div>
			{withThumbs && (
				<div className="wcb-product-images-preview__thumbs">
					{images.map((image, index) => (
						<div
							className={`wcb-product-images-preview__thumb ${index === 0 ? "is-selected" : ""}`}
							key={`${image.id}-${index}`}
						>
							<img src={image.thumb} alt={image.alt} />
							{image.hasVideo && <PlayIcon />}
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Preview;
