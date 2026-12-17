/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** OAuth 2.0 consumer key (public client) */
  readonly VITE_OAUTH_CLIENT_ID: string;
  /** callback URL registered with the consumer, exactly matched */
  readonly VITE_OAUTH_REDIRECT_URI: string;
  /** OpenStreetMap OAuth 2.0 application (public client), same callback URL */
  readonly VITE_OSM_OAUTH_CLIENT_ID?: string;
  /** OpenStreetMap website, e.g. the dev server for testing uploads */
  readonly VITE_OSM_URL?: string;
  /** API keys of Overpass instances, used for “Query features” if set */
  readonly VITE_OVERPASS_KEY_GEOFABRIK?: string;
  readonly VITE_OVERPASS_KEY_FAIRWAYMAPPER?: string;
  readonly VITE_OVERPASS_KEY_TRACESTRACK?: string;
  readonly VITE_OVERPASS_KEY_OVERSPAN?: string;
  /** abbreviated hash of the last commit at build time, empty if unknown */
  readonly VITE_COMMIT_HASH?: string;
  /** committer date (YYYY-MM-DD) of the last commit at build time */
  readonly VITE_COMMIT_DATE?: string;
}

/** tsrs can't read SFCs: .vue imports are typed loosely, not checked */
declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent;
  export default component;
}
