import React, { FC } from "react";
import { __ } from "@wordpress/i18n";
import MyLabelControl from "../MyLabelControl/MyLabelControl";
import { ResponsiveDevices } from "../MyResponsiveToggle/MyResponsiveToggle";
import useGetDeviceType from "../../../hooks/useGetDeviceType";
import {
	DimensionSettings,
	MyDimensionsNoGapControlData,
	MY_DIMENSIONS_NO_GAP_CONTROL_DEMO,
} from "./types";
import getValueFromAttrsResponsives from "../../../utils/getValueFromAttrsResponsives";
import MyDimensionsBoxControl from "./MyDimensionsUnitControl";

interface Props {
	className?: string;
	dimensionControl: MyDimensionsNoGapControlData;
	setAttrs__dimensions: (data: MyDimensionsNoGapControlData) => void;
	paddingMin?: number;
	marginMin?: number;
	inheritSides?: boolean;
}

function getInheritedValues(
	values: MyDimensionsNoGapControlData["padding"] | undefined,
	device: ResponsiveDevices,
): Partial<DimensionSettings> {
	if (device === "Desktop") {
		return {};
	}
	const inherited = { ...values?.Desktop };
	if (device === "Mobile" && values?.Tablet) {
		for (const side of ["top", "right", "bottom", "left"] as const) {
			const value = values.Tablet[side];
			if (value != null && value !== "") {
				inherited[side] = value;
			}
		}
	}
	return inherited;
}

const MyDimensionsNoGapControl: FC<Props> = ({
	className = "space-y-5",
	dimensionControl = MY_DIMENSIONS_NO_GAP_CONTROL_DEMO,
	setAttrs__dimensions,
	paddingMin = 0,
	marginMin = -99999,
	inheritSides = false,
}) => {
	const deviceType: ResponsiveDevices = useGetDeviceType() || "Desktop";
	//
	const { margin: marginProps, padding: paddingProps } = dimensionControl;

	const { currentDeviceValue: margin } = getValueFromAttrsResponsives(
		marginProps,
		deviceType
	);

	const { currentDeviceValue: padding } = getValueFromAttrsResponsives(
		paddingProps,
		deviceType
	);

	//

	const handleChangeMargin = (value: DimensionSettings) => {
		setAttrs__dimensions({
			...dimensionControl,
			margin: {
				...marginProps,
				[deviceType]: value,
			},
		});
	};

	const handleChangePadding = (value: DimensionSettings) => {
		setAttrs__dimensions({
			...dimensionControl,
			padding: {
				...paddingProps,
				[deviceType]: value,
			},
		});
	};

	return (
		<div className={className}>
			<MyDimensionsBoxControl
				label={
					<MyLabelControl hasResponsive className="">
						{__("Padding", "boostify-blocks")}
					</MyLabelControl>
				}
				values={(inheritSides ? paddingProps?.[deviceType] : padding) || {}}
				inheritedValues={inheritSides ? getInheritedValues(paddingProps, deviceType) : undefined}
				onChange={handleChangePadding}
				min={paddingMin}
			/>
			<MyDimensionsBoxControl
				label={
					<MyLabelControl className="" hasResponsive>
						{__("Margin", "boostify-blocks")}
					</MyLabelControl>
				}
				values={(inheritSides ? marginProps?.[deviceType] : margin) || {}}
				inheritedValues={inheritSides ? getInheritedValues(marginProps, deviceType) : undefined}
				onChange={handleChangeMargin}
				min={marginMin}
			/>
		</div>
	);
};

export default MyDimensionsNoGapControl;
