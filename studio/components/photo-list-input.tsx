import { useRef, type ChangeEvent } from "react";
import { UploadIcon } from "@sanity/icons/Upload";
import { Button, Stack } from "@sanity/ui";
import type { ArrayOfObjectsInputProps, ObjectSchemaType, UploadEvent } from "sanity";

/** A photo list with a button that uploads several photos at once. */
export function PhotoListInput(props: ArrayOfObjectsInputProps) {
  const { onUpload, readOnly, renderDefault, resolveUploader, schemaType } = props;
  const fileInput = useRef<HTMLInputElement>(null);

  const handleChange = ({ currentTarget }: ChangeEvent<HTMLInputElement>) => {
    const photoType = schemaType.of[0] as ObjectSchemaType;
    for (const file of Array.from(currentTarget.files ?? [])) {
      const uploader = resolveUploader(photoType, file) as UploadEvent["uploader"] | null;
      if (uploader) onUpload?.({ file, schemaType: photoType, uploader });
    }
    // Lets the same files be chosen again.
    currentTarget.value = "";
  };

  return (
    <Stack gap={3}>
      <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={handleChange} />
      <Button
        icon={UploadIcon}
        text="Upload photos"
        mode="ghost"
        disabled={readOnly}
        onClick={() => fileInput.current?.click()}
      />
      {renderDefault(props)}
    </Stack>
  );
}
