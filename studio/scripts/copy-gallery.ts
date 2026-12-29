import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2026-08-01" });

/** Copies the photos stored in the Home page into the Gallery. The Home page is left as it is. */
async function copyGallery() {
  const [home, homeDraft, gallery, galleryDraft] = await Promise.all(
    ["homePage", "drafts.homePage", "gallery", "drafts.gallery"].map((id) => client.getDocument(id))
  );

  if (gallery || galleryDraft) {
    console.log("The Gallery already has content, so nothing was copied.");
    return;
  }

  const published = home?.gallery;
  const draft = homeDraft?.gallery;
  const hasUnpublishedChanges = draft && JSON.stringify(draft) !== JSON.stringify(published);
  const transaction = client.transaction();

  if (published?.photos?.length) {
    const { photos, heading } = published;
    transaction.create({ _id: "gallery", _type: "gallery", photos, heading });
    console.log(`Published photos: ${photos.length}`);
  }
  if (hasUnpublishedChanges && draft.photos?.length) {
    const { photos, heading } = draft;
    transaction.create({ _id: "drafts.gallery", _type: "gallery", photos, heading });
    console.log(`Photos in unpublished changes: ${photos.length}`);
  }

  if (!transaction.toJSON().length) {
    console.log("The Home page has no photos to copy.");
    return;
  }

  await transaction.commit();
  console.log("Copied to the Gallery.");
}

await copyGallery();
