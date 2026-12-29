import {
	BaseControl,
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import { DEFAULT_MEDIA_UPLOAD } from "../components/controls/MyMediaUploadCheck";
import SelecIcon, {
	type MyIcon,
} from "../components/controls/SelectIcon/SelecIcon";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { BreadcrumbAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<BreadcrumbAttributes>,
	"attributes" | "setAttributes"
>;

const SEPARATOR_PRESETS = ["/", ">", "›", "»", "•", "—"] as const;

const DEFAULT_HOME_ICON: MyIcon = {
	type: "icon",
	iconName: "lni-home",
	imageData: DEFAULT_MEDIA_UPLOAD,
	svgCode: "",
};

export default function WcbBreadcrumbPanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const {
		showHome,
		homeLabel,
		showHomeIcon,
		homeIcon,
		showShop = false,
		showCategories = true,
		showCurrent,
		separator,
		alignment = { Desktop: "" },
	} = attributes;
	const activeHomeIcon: MyIcon = homeIcon ?? DEFAULT_HOME_ICON;
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;

	return (
		<PanelBody title={__("Content", "boostify-blocks")}>
			<ToggleControl
				label={__("Show home", "boostify-blocks")}
				checked={showHome}
				onChange={(nextShowHome) => setAttributes({ showHome: nextShowHome })}
			/>
			{showHome && (
				<div className="pl-3 ml-1 mb-4 border-l-2 border-slate-200">
					<TextControl
						label={__("Home label", "boostify-blocks")}
						value={homeLabel}
						onChange={(nextHomeLabel) =>
							setAttributes({ homeLabel: nextHomeLabel })
						}
						help={__(
							"Leave blank with Home icon enabled to display icon only.",
							"boostify-blocks",
						)}
					/>
					<ToggleControl
						label={__("Show home icon", "boostify-blocks")}
						checked={showHomeIcon}
						onChange={(nextShowHomeIcon) =>
							setAttributes({ showHomeIcon: nextShowHomeIcon })
						}
					/>
					{showHomeIcon && (
						<div className="mt-2">
							<SelecIcon
								isCompact
								label={__("Home icon", "boostify-blocks")}
								iconData={activeHomeIcon}
								onChange={(nextIcon) => {
									const isClearedOrDefault =
										nextIcon.type === "icon" &&
										(!nextIcon.iconName || nextIcon.iconName === "lni-home");
									setAttributes({
										homeIcon: isClearedOrDefault ? undefined : nextIcon,
									});
								}}
							/>
						</div>
					)}
				</div>
			)}
			<ToggleControl
				label={__("Show shop", "boostify-blocks")}
				checked={showShop}
				onChange={(nextShowShop) =>
					setAttributes({ showShop: nextShowShop ? true : undefined })
				}
			/>
			<ToggleControl
				label={__("Show categories", "boostify-blocks")}
				checked={showCategories}
				onChange={(nextShowCategories) =>
					setAttributes({
						showCategories: nextShowCategories ? undefined : false,
					})
				}
			/>
			<ToggleControl
				label={__("Show current page", "boostify-blocks")}
				checked={showCurrent}
				onChange={(nextShowCurrent) =>
					setAttributes({ showCurrent: nextShowCurrent })
				}
			/>
			<hr className="my-4 border-t border-slate-200 border-b-0" />
			<TextControl
				label={__("Separator", "boostify-blocks")}
				value={separator}
				onChange={(nextSeparator) =>
					setAttributes({ separator: nextSeparator })
				}
			/>
			<BaseControl id="wcb-breadcrumb-separator-presets">
				<div className="flex flex-wrap gap-1.5 -mt-2 mb-2">
					{SEPARATOR_PRESETS.map((preset) => (
						<Button
							key={preset}
							isSmall
							variant={separator === preset ? "primary" : "secondary"}
							onClick={() => setAttributes({ separator: preset })}
						>
							{preset}
						</Button>
					))}
				</div>
			</BaseControl>
			<MyTextAlignControl
				hasResponsive
				textAlignment={currentAlignment || undefined}
				onChange={(value) => {
					if (value === "left" || value === "center" || value === "right") {
						setAttributes({ alignment: { ...alignment, [device]: value } });
					}
				}}
			/>
		</PanelBody>
	);
}
