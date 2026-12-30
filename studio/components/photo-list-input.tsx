import { useState } from "react";
import { ImagesIcon } from "@sanity/icons/Images";
import { Button } from "@sanity/ui";
import {
  insert,
  PatchEvent,
  setIfMissing,
  type ArrayInputFunctionsProps,
  type ArrayOfObjectsInputProps,
  type ArraySchemaType,
  type AssetFromSource,
  type AssetSourceComponentProps,
} from "sanity";
import { mediaAssetSource } from "sanity-plugin-media";

type Photo = { _key: string; _type?: string; asset?: { _type: "reference"; _ref: string } };

const MediaPicker = mediaAssetSource.component;

function AddFromMedia({ onChange, readOnly, value = [] }: ArrayInputFunctionsProps<Photo, ArraySchemaType>) {
  const [isOpen, setIsOpen] = useState(false);
  const listed = value.flatMap(({ asset }) => asset?._ref ?? []);

  const handleSelect = (selected: AssetFromSource[]) => {
    const photos = selected
      .map((asset) => String(asset.value))
      .filter((id) => !listed.includes(id))
      .map((id) => ({
        _key: crypto.randomUUID(),
        _type: "photo",
        asset: { _type: "reference", _ref: id },
      }));
    if (photos.length > 0) onChange(PatchEvent.from([setIfMissing([]), insert(photos, "after", [-1])]));
    setIsOpen(false);
  };

  return (
    <>
      <Button
        icon={ImagesIcon}
        text="Add from Media"
        mode="ghost"
        disabled={readOnly}
        onClick={() => setIsOpen(true)}
      />
      {isOpen && (
        <MediaPicker
          accept="image/*"
          assetSource={mediaAssetSource}
          assetType="image"
          // Sanity's types only list "single", but the Media picker also takes "multiple".
          selectionType={"multiple" as AssetSourceComponentProps["selectionType"]}
          selectedAssets={listed.map((_id) => ({ _id })) as AssetSourceComponentProps["selectedAssets"]}
          onClose={() => setIsOpen(false)}
          onSelect={handleSelect}
        />
      )}
    </>
  );
}

/** A photo list where several photos can be added from Media at once. */
export function PhotoListInput(props: ArrayOfObjectsInputProps<Photo>) {
  return props.renderDefault({ ...props, arrayFunctions: AddFromMedia });
}
