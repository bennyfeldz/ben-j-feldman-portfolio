import type { ComponentType } from "react";
import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { VideoIcon } from "@sanity/icons/Video";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

import { NEWEST_FIRST } from "./schemaTypes/production";

type Singleton = { type: string; title: string; icon: ComponentType };

const HOME_PAGE: Singleton = { type: "homePage", title: "Home page", icon: HomeIcon };
const GALLERY: Singleton = { type: "gallery", title: "Gallery", icon: ImagesIcon };
const VIDEOS: Singleton = { type: "videos", title: "Videos", icon: PlayIcon };
const SITE_SETTINGS: Singleton = { type: "siteSettings", title: "Contact and links", icon: CogIcon };

const SINGLETONS = [HOME_PAGE, GALLERY, VIDEOS, SITE_SETTINGS];

/** Whether a document type has only one document. */
export const isSingleton = (type: string) => SINGLETONS.some((singleton) => singleton.type === type);

const singletonItem = (S: StructureBuilder, { type, title, icon }: Singleton) =>
  S.listItem().id(type).title(title).icon(icon).child(S.document().schemaType(type).documentId(type).title(title));

/** The Studio sidebar. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website")
    .items([
      singletonItem(S, HOME_PAGE),
      singletonItem(S, GALLERY),
      S.listItem()
        .title("Shows and films")
        .icon(VideoIcon)
        .child(S.documentTypeList("production").title("Shows and films").defaultOrdering(NEWEST_FIRST)),
      singletonItem(S, VIDEOS),
      singletonItem(S, SITE_SETTINGS),
    ]);
