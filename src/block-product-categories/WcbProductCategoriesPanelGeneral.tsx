import {
	BaseControl,
	Button,
	FormTokenField,
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { store as coreDataStore } from "@wordpress/core-data";
import { useSelect } from "@wordpress/data";
import { useEffect, useMemo, useState } from "@wordpress/element";
import { decodeEntities } from "@wordpress/html-entities";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type {
	CategoryLevel,
	ProductCategoriesAttributes,
} from "./attributes";

type Props = Pick<
	BlockEditProps<ProductCategoriesAttributes>,
	"attributes" | "setAttributes"
>;

// @types/wordpress__components predates placeholder and experimental FormTokenField props.
const CategoryTokenField = FormTokenField as unknown as ComponentType<{
	label?: string;
	value?: readonly (string | { value: string })[];
	suggestions?: readonly string[];
	placeholder?: string;
	__experimentalExpandOnFocus?: boolean;
	__experimentalShowHowTo?: boolean;
	__experimentalValidateInput?: (input: string) => boolean;
	onInputChange?: (input: string) => void;
	onChange?: (tokens: readonly (string | { value: string })[]) => void;
}>;

interface ProductCategoryTerm {
	id: number;
	name: string;
	parent: number;
}

interface TaxonomyDataStore {
	getEntityRecords(
		kind: "taxonomy",
		name: "product_cat",
		query: Record<string, unknown>,
	): ProductCategoryTerm[] | null;
}

const BASE_CATEGORIES_QUERY = {
	per_page: 100,
	hide_empty: false,
	orderby: "name",
	order: "asc",
	_fields: "id,name,parent",
};

const CATEGORY_LEVEL_HELP: Record<CategoryLevel, string> = {
	all: __("Shows all categories assigned to the product.", "boostify-blocks"),
	top_level: __(
		"Shows only root categories assigned to the product.",
		"boostify-blocks",
	),
	leaf: __(
		"Hides parent categories when a more specific child category is also assigned.",
		"boostify-blocks",
	),
};

function ExcludeCategoriesControl({
	selectedIds,
	onChange,
}: {
	selectedIds: number[];
	onChange: (nextIds: number[]) => void;
}) {
	const [searchInput, setSearchInput] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");

	useEffect(() => {
		const trimmed = searchInput.trim();
		if (!trimmed) {
			setDebouncedSearch("");
			return;
		}
		const timer = window.setTimeout(() => {
			setDebouncedSearch(trimmed);
		}, 200);
		return () => window.clearTimeout(timer);
	}, [searchInput]);

	const selectedKey = selectedIds.join(",");
	const selectedQuery = useMemo(() => {
		if (!selectedIds.length) {
			return null;
		}
		return {
			include: selectedIds.slice(0, 100),
			per_page: 100,
			hide_empty: false,
			_fields: "id,name,parent",
		};
	}, [selectedKey]);

	const baseTerms = useSelect((select) => {
		const core = select(coreDataStore) as unknown as TaxonomyDataStore;
		return core.getEntityRecords("taxonomy", "product_cat", BASE_CATEGORIES_QUERY);
	}, []);

	const hasMoreThanPage = (baseTerms?.length ?? 0) >= 100;
	const searchQuery = useMemo(() => {
		if (!debouncedSearch || !hasMoreThanPage) {
			return null;
		}
		return {
			...BASE_CATEGORIES_QUERY,
			search: debouncedSearch,
		};
	}, [debouncedSearch, hasMoreThanPage]);

	const { searchTerms, selectedTerms } = useSelect(
		(select) => {
			const core = select(coreDataStore) as unknown as TaxonomyDataStore;
			return {
				searchTerms: searchQuery
					? core.getEntityRecords("taxonomy", "product_cat", searchQuery)
					: null,
				selectedTerms: selectedQuery
					? core.getEntityRecords("taxonomy", "product_cat", selectedQuery)
					: null,
			};
		},
		[searchQuery, selectedQuery],
	);

	const { idToLabel, labelToId, suggestions } = useMemo(() => {
		const termMap = new Map<number, { id: number; name: string }>();
		const collect = (list: ProductCategoryTerm[] | null) => {
			if (!Array.isArray(list)) {
				return;
			}
			for (const term of list) {
				if (term && Number.isInteger(term.id) && term.id > 0) {
					termMap.set(term.id, {
						id: term.id,
						name: decodeEntities(term.name || "").trim(),
					});
				}
			}
		};

		collect(baseTerms);
		collect(searchTerms);
		collect(selectedTerms);

		const nameCounts = new Map<string, number>();
		for (const term of termMap.values()) {
			const lower = term.name.toLowerCase();
			nameCounts.set(lower, (nameCounts.get(lower) ?? 0) + 1);
		}

		const nextIdToLabel = new Map<number, string>();
		const nextLabelToId = new Map<string, number>();

		for (const term of termMap.values()) {
			const lower = term.name.toLowerCase();
			const label =
				!term.name || (nameCounts.get(lower) ?? 0) > 1
					? `${term.name || __("Category", "boostify-blocks")} (#${term.id})`
					: term.name;
			nextIdToLabel.set(term.id, label);
			nextLabelToId.set(label.toLowerCase(), term.id);
		}

		for (const id of selectedIds) {
			if (!nextIdToLabel.has(id)) {
				const fallback = `#${id}`;
				nextIdToLabel.set(id, fallback);
				nextLabelToId.set(fallback.toLowerCase(), id);
			}
		}

		const selectedSet = new Set(selectedIds);
		const nextSuggestions = Array.from(nextIdToLabel.entries())
			.filter(([id]) => !selectedSet.has(id))
			.map(([, label]) => label)
			.sort((a, b) => a.localeCompare(b));

		return {
			idToLabel: nextIdToLabel,
			labelToId: nextLabelToId,
			suggestions: nextSuggestions,
		};
	}, [baseTerms, searchTerms, selectedTerms, selectedKey]);

	const tokenValues = useMemo(
		() => selectedIds.map((id) => idToLabel.get(id) ?? `#${id}`),
		[selectedKey, idToLabel],
	);

	return (
		<BaseControl
			id="wcb-product-categories-exclude"
			help={__(
				"Selected categories will be hidden from this block.",
				"boostify-blocks",
			)}
		>
			<CategoryTokenField
				label={__("Exclude categories", "boostify-blocks")}
				value={tokenValues}
				suggestions={suggestions}
				placeholder={__("Select categories to exclude", "boostify-blocks")}
				__experimentalExpandOnFocus
				__experimentalShowHowTo={false}
				__experimentalValidateInput={(input) =>
					labelToId.has(input.trim().toLowerCase())
				}
				onInputChange={setSearchInput}
				onChange={(tokens) => {
					const nextIds: number[] = [];
					const seen = new Set<number>();
					for (const token of tokens) {
						const raw = typeof token === "string" ? token : token.value;
						const id = labelToId.get(raw.trim().toLowerCase());
						if (id && !seen.has(id)) {
							seen.add(id);
							nextIds.push(id);
						}
					}
					onChange(nextIds);
				}}
			/>
			{selectedIds.length > 0 && (
				<Button
					variant="link"
					className="mt-2"
					onClick={() => onChange([])}
				>
					{__("Clear excluded categories", "boostify-blocks")}
				</Button>
			)}
		</BaseControl>
	);
}

export default function WcbProductCategoriesPanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const {
		showLabel,
		label,
		separator,
		linkCategories,
		excludeCategories,
		categoryLevel = "all",
		alignment = { Desktop: "" },
	} = attributes;
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;
	const cleanExcludeIds = Array.isArray(excludeCategories)
		? excludeCategories.filter((id) => Number.isInteger(id) && id > 0)
		: [];
	const hasCustomFiltering =
		cleanExcludeIds.length > 0 || categoryLevel !== "all";

	return (
		<>
			<PanelBody title={__("Content", "boostify-blocks")}>
				<ToggleControl
					label={__("Show label", "boostify-blocks")}
					checked={showLabel}
					onChange={(showLabel) => setAttributes({ showLabel })}
				/>
				{showLabel && (
					<TextControl
						label={__("Custom label", "boostify-blocks")}
						value={label}
						onChange={(label) => setAttributes({ label })}
						help={__(
							"Leave blank to use Category or Categories automatically.",
							"boostify-blocks",
						)}
					/>
				)}
				<TextControl
					label={__("Separator", "boostify-blocks")}
					value={separator}
					onChange={(separator) => setAttributes({ separator })}
				/>
				<ToggleControl
					label={__("Link to category pages", "boostify-blocks")}
					checked={linkCategories}
					onChange={(linkCategories) => setAttributes({ linkCategories })}
				/>
				<MyTextAlignControl
					hasResponsive
					textAlignment={currentAlignment || undefined}
					onChange={(value) => {
						if (value === "left" || value === "center" || value === "right") {
							setAttributes({ alignment: { ...alignment, [device]: value } });
						}
					}}
				/>
				{alignment[device] && (
					<Button
						variant="link"
						className="mt-2"
						onClick={() =>
							setAttributes({ alignment: { ...alignment, [device]: "" } })
						}
					>
						{device === "Desktop"
							? __("Use theme default", "boostify-blocks")
							: __("Inherit alignment", "boostify-blocks")}
					</Button>
				)}
			</PanelBody>
			<PanelBody
				title={__("Filtering", "boostify-blocks")}
				initialOpen={hasCustomFiltering}
			>
				<SelectControl
					label={__("Category level", "boostify-blocks")}
					value={categoryLevel}
					options={[
						{ label: __("All assigned", "boostify-blocks"), value: "all" },
						{
							label: __("Top-level only", "boostify-blocks"),
							value: "top_level",
						},
						{
							label: __("Child only (deepest)", "boostify-blocks"),
							value: "leaf",
						},
					]}
					help={CATEGORY_LEVEL_HELP[categoryLevel] ?? CATEGORY_LEVEL_HELP.all}
					onChange={(value) =>
						setAttributes({
							categoryLevel:
								value === "all" ? undefined : (value as CategoryLevel),
						})
					}
				/>
				<ExcludeCategoriesControl
					selectedIds={cleanExcludeIds}
					onChange={(nextIds) =>
						setAttributes({
							excludeCategories: nextIds.length ? nextIds : undefined,
						})
					}
				/>
			</PanelBody>
		</>
	);
}
