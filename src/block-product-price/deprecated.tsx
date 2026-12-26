import attributes from "./attributes";

// Before SaveCommon, the block stored its anchor in the comment and saved no HTML.
const v1 = {
	attributes: { ...attributes, anchor: { type: "string" } },
	supports: { anchor: false },
	save: () => null,
};

const deprecated = [v1];

export default deprecated;
