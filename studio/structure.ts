import type { ComponentType } from "react";
import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import { VideoIcon } from "@sanity/icons/Video";
import type { StructureResolver } from "sanity/structure";

type Singleton = { type: string; title: string; icon: ComponentType };

const SINGLETONS: Singleton[] = [
  { type: "homePage", title: "Home page", icon: HomeIcon },
  { type: "siteSettings", title: "Contact and links", icon: CogIcon },
];

/** Whether a document type has only one document. */
export const isSingleton = (type: string) => SINGLETONS.some((singleton) => singleton.type === type);

/** The Studio sidebar. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website")
    .items([
      ...SINGLETONS.map(({ type, title, icon }) =>
        S.listItem().id(type).title(title).icon(icon).child(S.document().schemaType(type).documentId(type).title(title))
      ),
      S.listItem()
        .title("Shows and films")
        .icon(VideoIcon)
        .child(
          S.documentTypeList("production")
            .title("Shows and films")
            .defaultOrdering([
              { field: "year", direction: "desc" },
              { field: "title", direction: "asc" },
            ])
        ),
    ]);
