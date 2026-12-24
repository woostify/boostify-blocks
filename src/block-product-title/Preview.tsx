import { Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";

export default function Preview({ context }: { context: ProductContext }) {
	const { loading, title } = useProductEditorContext(context);

	return (
		<span className="wcb-product-title__text">
			{loading ? <Spinner /> : title || __("Product title", "boostify-blocks")}
		</span>
	);
}
