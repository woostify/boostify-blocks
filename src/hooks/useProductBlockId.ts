import { store as blockEditorStore } from "@wordpress/block-editor";
import { useSelect } from "@wordpress/data";
import { useEffect } from "@wordpress/element";
import { converClientIdToUniqueClass } from "../utils/converUniqueIdToAnphaKey";

interface ProductBlockEditor {
	getClientIdsWithDescendants(): string[];
	getBlockName(clientId: string): string | null;
	getBlockAttributes(clientId: string): { uniqueId?: string } | null;
}

export default function useProductBlockId(
	blockName: string,
	clientId: string,
	savedId: string | undefined,
	onChange: (attributes: { uniqueId: string }) => void,
): string {
	const ownsSavedId = useSelect(
		(select) => {
			if (!savedId || !/^wcb-[a-z0-9-]+$/.test(savedId)) {
				return false;
			}
			const editor = select(blockEditorStore) as ProductBlockEditor;
			return (
				editor
					.getClientIdsWithDescendants()
					.find(
						(id) =>
							editor.getBlockName(id) === blockName &&
							editor.getBlockAttributes(id)?.uniqueId === savedId,
					) === clientId
			);
		},
		[blockName, clientId, savedId],
	);
	const uniqueId =
		ownsSavedId && savedId ? savedId : converClientIdToUniqueClass(clientId);
	useEffect(() => {
		if (savedId !== uniqueId) {
			onChange({ uniqueId });
		}
	}, [savedId, uniqueId, onChange]);
	return uniqueId;
}
