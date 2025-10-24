import React, { useState, useEffect } from "react";
import { cn } from "../../utils/cn";

// Icon name type based on available SVG files
export type IconName =
  | "abc"
  | "adjustments-horizontal"
  | "adjustments-vertical"
  | "alert"
  | "alert-circle"
  | "alert-circle-solid"
  | "alert-solid"
  | "archive-box"
  | "archive-box-arrow-down"
  | "archive-box-x-mark"
  | "arrow-down"
  | "arrow-down-circle"
  | "arrow-down-left"
  | "arrow-down-on-square"
  | "arrow-down-on-square-stack"
  | "arrow-down-right"
  | "arrow-down-tray"
  | "arrow-left"
  | "arrow-left-circle"
  | "arrow-left-end-on-rectangle"
  | "arrow-left-start-on-rectangle"
  | "arrow-long-down"
  | "arrow-long-left"
  | "arrow-long-right"
  | "arrow-long-up"
  | "arrow-path"
  | "arrow-right"
  | "arrow-right-circle"
  | "arrow-right-end-on-rectangle"
  | "arrow-right-start-on-rectangle"
  | "arrow-trending-down"
  | "arrow-trending-up"
  | "arrow-turn-down-left"
  | "arrow-turn-down-right"
  | "arrow-turn-left-down"
  | "arrow-turn-left-up"
  | "arrow-turn-right-down"
  | "arrow-turn-right-up"
  | "arrow-turn-up-left"
  | "arrow-turn-up-right"
  | "arrow-up"
  | "arrow-up-circle"
  | "arrow-up-left"
  | "arrow-up-on-square"
  | "arrow-up-on-square-stack"
  | "arrow-up-right"
  | "arrow-up-tray"
  | "arrow-uturn-down"
  | "arrow-uturn-left"
  | "arrow-uturn-right"
  | "arrow-uturn-up"
  | "arrows-pointing-in"
  | "arrows-pointing-out"
  | "arrows-right-left"
  | "arrows-up-down"
  | "at-symbol"
  | "at-symbol-new"
  | "backspace"
  | "backspace-new"
  | "backward"
  | "backward-new"
  | "banknotes"
  | "banknotes-new"
  | "bars-2"
  | "bars-3"
  | "bars-3-bottom-left"
  | "bars-3-bottom-left-new"
  | "bars-3-bottom-right"
  | "bars-3-center-left"
  | "bars-3-new"
  | "bars-4"
  | "bars-arrow-down"
  | "bars-arrow-up"
  | "battery-0"
  | "battery-100"
  | "battery-50"
  | "beaker"
  | "bell"
  | "bell-alert"
  | "bell-slash"
  | "bell-snooze"
  | "bold"
  | "bolt"
  | "bolt-slash"
  | "book-open"
  | "book-open-solid"
  | "bookmark"
  | "bookmark-slash"
  | "bookmark-square"
  | "briefcase"
  | "bug-ant"
  | "building-library"
  | "building-office"
  | "building-office-2"
  | "building-school"
  | "building-storefront"
  | "cake"
  | "calculator"
  | "calendar"
  | "calendar-days"
  | "calendar-weekly"
  | "camera"
  | "chart-bar"
  | "chart-bar-square"
  | "chart-pie"
  | "chat-bubble-bottom-center"
  | "chat-bubble-bottom-center-text"
  | "chat-bubble-bottom-center-union"
  | "chat-bubble-left"
  | "chat-bubble-left-ellipsis"
  | "chat-bubble-left-right"
  | "chat-bubble-left-union"
  | "chat-bubble-oval-left"
  | "chat-bubble-oval-left-ellipsis"
  | "chat-bubble-oval-left-union"
  | "check"
  | "check-badge"
  | "check-circle"
  | "check-circle-solid"
  | "chevron-double-down"
  | "chevron-double-left"
  | "chevron-double-right"
  | "chevron-double-up"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "chevron-up-down"
  | "circle"
  | "circle-stack"
  | "clipboard"
  | "clock"
  | "close-sidebar"
  | "code-bracket"
  | "code-bracket-square"
  | "cog"
  | "cog-6-tooth"
  | "cog-8-tooth"
  | "command-line"
  | "computer-desktop"
  | "cpu-chip"
  | "credit-card"
  | "cube"
  | "cube-transparent"
  | "cursor-arrow-rays"
  | "cursor-arrow-ripple"
  | "device-phone-mobile"
  | "device-tablet"
  | "divide"
  | "document"
  | "document-arrow-down"
  | "document-arrow-up"
  | "document-chart-bar"
  | "document-check"
  | "document-duplicate"
  | "document-magnifying-glass"
  | "document-minus"
  | "document-plus"
  | "document-text"
  | "ellipsis-horizontal"
  | "ellipsis-horizontal-circle"
  | "ellipsis-vertical"
  | "envelope"
  | "envelope-open"
  | "equals"
  | "eye"
  | "eye-dropper"
  | "eye-slash"
  | "face-smile"
  | "fb_delete"
  | "fb_success"
  | "fb_warning"
  | "film"
  | "finger-print"
  | "fire"
  | "flag"
  | "flag-afghanistan"
  | "flag-aland-islands"
  | "flag-albania"
  | "flag-algeria"
  | "flag-american-samoa"
  | "flag-andorra"
  | "flag-angola"
  | "flag-anguilla"
  | "flag-antarctica"
  | "flag-antigua-and-barbuda"
  | "flag-argentina"
  | "flag-armenia"
  | "flag-aruba"
  | "flag-australia"
  | "flag-austria"
  | "flag-azerbaijan"
  | "flag-bahamas"
  | "flag-bahrain"
  | "flag-bangladesh"
  | "flag-barbados"
  | "flag-belarus"
  | "flag-belgium"
  | "flag-belize"
  | "flag-benin"
  | "flag-bermuda"
  | "flag-bhutan"
  | "flag-bolivia"
  | "flag-bosnia-and-herzegovina"
  | "flag-botswana"
  | "flag-brazil"
  | "flag-british-indian-ocean-territory"
  | "flag-british-virgin-islands"
  | "flag-brunei"
  | "flag-bulgaria"
  | "flag-burkina-faso"
  | "flag-burundi"
  | "flag-cambodia"
  | "flag-cameroon"
  | "flag-canada"
  | "flag-canary-islands"
  | "flag-cape-verde"
  | "flag-caribbean-netherlands"
  | "flag-cayman-islands"
  | "flag-central-african-republic"
  | "flag-chad"
  | "flag-chile"
  | "flag-china"
  | "flag-christmas-island"
  | "flag-cocos-keeling-islands"
  | "flag-colombia"
  | "flag-comoros"
  | "flag-congo-brazzaville"
  | "flag-congo-kinshasa"
  | "flag-cook-islands"
  | "flag-costa-rica"
  | "flag-cote-divoire"
  | "flag-croatia"
  | "flag-cuba"
  | "flag-curacao"
  | "flag-cyprus"
  | "flag-denmark"
  | "flag-djibouti"
  | "flag-dominica"
  | "flag-dominican-republic"
  | "flag-ecuador"
  | "flag-egypt"
  | "flag-el-salvador"
  | "flag-england"
  | "flag-equatorial-guinea"
  | "flag-eritrea"
  | "flag-estonia"
  | "flag-eswatini"
  | "flag-ethiopia"
  | "flag-european-union"
  | "flag-falkland-islands"
  | "flag-faroe-islands"
  | "flag-fiji"
  | "flag-finland"
  | "flag-france"
  | "flag-french-guiana"
  | "flag-french-polynesia"
  | "flag-french-southern-territories"
  | "flag-gabon"
  | "flag-gambia"
  | "flag-georgia"
  | "flag-germany"
  | "flag-ghana"
  | "flag-gibraltar"
  | "flag-greece"
  | "flag-greenland"
  | "flag-grenada"
  | "flag-guadeloupe"
  | "flag-guam"
  | "flag-guatemala"
  | "flag-guernsey"
  | "flag-guinea-bissau"
  | "flag-guyana"
  | "flag-haiti"
  | "flag-honduras"
  | "flag-hong-kong-sar-china"
  | "flag-hungary"
  | "flag-iceland"
  | "flag-india"
  | "flag-indonesia"
  | "flag-iran"
  | "flag-iraq"
  | "flag-ireland"
  | "flag-isle-of-man"
  | "flag-israel"
  | "flag-italy"
  | "flag-jamaica"
  | "flag-japan"
  | "flag-jersey"
  | "flag-jordan"
  | "flag-kazakhstan"
  | "flag-kenya"
  | "flag-kiribati"
  | "flag-kosovo"
  | "flag-kuwait"
  | "flag-kyrgyzstan"
  | "flag-laos"
  | "flag-latvia"
  | "flag-lebanon"
  | "flag-lesotho"
  | "flag-liberia"
  | "flag-libya"
  | "flag-liechtenstein"
  | "flag-lithuania"
  | "flag-luxembourg"
  | "flag-macao-sar-china"
  | "flag-madagascar"
  | "flag-malawi"
  | "flag-malaysia"
  | "flag-maldives"
  | "flag-mali"
  | "flag-malta"
  | "flag-marshall-islands"
  | "flag-martinique"
  | "flag-mauritania"
  | "flag-mauritius"
  | "flag-mayotte"
  | "flag-mexico"
  | "flag-micronesia"
  | "flag-moldova"
  | "flag-monaco"
  | "flag-mongolia"
  | "flag-montenegro"
  | "flag-montserrat"
  | "flag-morocco"
  | "flag-mozambique"
  | "flag-myanmar-burma"
  | "flag-namibia"
  | "flag-nauru"
  | "flag-nepal"
  | "flag-netherlands"
  | "flag-new-caledonia"
  | "flag-new-zealand"
  | "flag-nicaragua"
  | "flag-niger"
  | "flag-nigeria"
  | "flag-niue"
  | "flag-norfolk-island"
  | "flag-north-korea"
  | "flag-north-macedonia"
  | "flag-northern-mariana-islands"
  | "flag-norway"
  | "flag-oman"
  | "flag-pakistan"
  | "flag-palau"
  | "flag-palestinian-territories"
  | "flag-panama"
  | "flag-papua-new-guinea"
  | "flag-paraguay"
  | "flag-peru"
  | "flag-philippines"
  | "flag-pitcairn-islands"
  | "flag-poland"
  | "flag-portugal"
  | "flag-puerto-rico"
  | "flag-qatar"
  | "flag-reunion"
  | "flag-romania"
  | "flag-russia"
  | "flag-rwanda"
  | "flag-samoa"
  | "flag-san-marino"
  | "flag-saudi-arabia"
  | "flag-scotland"
  | "flag-senegal"
  | "flag-serbia"
  | "flag-seychelles"
  | "flag-sierra-leone"
  | "flag-singapore"
  | "flag-sint-maarten"
  | "flag-slovakia"
  | "flag-slovenia"
  | "flag-solomon-islands"
  | "flag-somalia"
  | "flag-south-africa"
  | "flag-south-georgia-and-south-sandwich-islands"
  | "flag-south-korea"
  | "flag-south-sudan"
  | "flag-spain"
  | "flag-sri-lanka"
  | "flag-st-barthaelemy"
  | "flag-st-helena"
  | "flag-st-kitts-and-nevis"
  | "flag-st-lucia"
  | "flag-st-pierre-and-miquelon"
  | "flag-st-vincent-and-grenadines"
  | "flag-sudan"
  | "flag-suriname"
  | "flag-sweden"
  | "flag-switzerland"
  | "flag-syria"
  | "flag-taiwan"
  | "flag-tajikistan"
  | "flag-tanzania"
  | "flag-thailand"
  | "flag-timor-leste"
  | "flag-togo"
  | "flag-tokelau"
  | "flag-tonga"
  | "flag-trinidad-and-tobago"
  | "flag-tunisia"
  | "flag-turkey"
  | "flag-turkmenistan"
  | "flag-turks-and-caicos-islands"
  | "flag-tuvalu"
  | "flag-uganda"
  | "flag-ukraine"
  | "flag-united-arab-emirates"
  | "flag-united-kingdom"
  | "flag-united-nations"
  | "flag-united-states"
  | "flag-uruguay"
  | "flag-us-virgin-islands"
  | "flag-uzbekistan"
  | "flag-vanuatu"
  | "flag-vatican-city"
  | "flag-venezuela"
  | "flag-vietnam"
  | "flag-wales"
  | "flag-wallis-and-futuna"
  | "flag-western-sahara"
  | "flag-yemen"
  | "flag-zambia"
  | "flag-zimbabwe"
  | "folder"
  | "folder-arrow-down"
  | "folder-minus"
  | "folder-open"
  | "folder-plus"
  | "forward"
  | "funnel"
  | "gif"
  | "gift"
  | "gift-top"
  | "globe-alt"
  | "globe-americas"
  | "globe-asia-australia"
  | "globe-europe-africa"
  | "h1"
  | "h2"
  | "h3"
  | "hand-raised"
  | "hand-thumb-down"
  | "hand-thumb-up"
  | "hashtag"
  | "headphone"
  | "heart"
  | "heart-solid"
  | "home"
  | "identification"
  | "inbox"
  | "inbox-arrow-down"
  | "inbox-stack"
  | "information"
  | "information-solid"
  | "italic"
  | "key"
  | "language"
  | "lifebuoy"
  | "light-bulb"
  | "link"
  | "link-slash"
  | "list-bullet"
  | "lock-closed"
  | "lock-closed-solid"
  | "lock-open"
  | "magnifying-glass"
  | "magnifying-glass-circle"
  | "magnifying-glass-minus"
  | "magnifying-glass-new"
  | "magnifying-glass-plus"
  | "map"
  | "map-pin"
  | "megaphone"
  | "microphone"
  | "microphone-solid"
  | "minus"
  | "minus-circle"
  | "moon"
  | "musical-note"
  | "newspaper"
  | "no-symbol"
  | "numbered-list"
  | "paint-brush"
  | "paper-airplane"
  | "paper-clip"
  | "pause"
  | "pause-circle"
  | "pause-solid"
  | "pencil"
  | "pencil-square"
  | "percent-badge"
  | "phone"
  | "phone-arrow-down-left"
  | "phone-arrow-up-right"
  | "phone-x-mark"
  | "photo"
  | "play"
  | "play-circle"
  | "play-pause"
  | "play-solid"
  | "plus"
  | "plus-circle"
  | "power"
  | "presentation-chart-bar"
  | "presentation-chart-line"
  | "printer"
  | "puzzle-piece"
  | "qr-code"
  | "question"
  | "question-solid"
  | "queue-list"
  | "radio"
  | "radio-checked"
  | "radio-unchecked"
  | "receipt-percent"
  | "receipt-refund"
  | "rectangle-group"
  | "rectangle-stack"
  | "rocket-launch"
  | "rss"
  | "scale"
  | "scissors"
  | "server"
  | "server-stack"
  | "share"
  | "shield-check"
  | "shield-exclamation"
  | "shopping-bag"
  | "shopping-cart"
  | "signal"
  | "signal-slash"
  | "slash"
  | "sparkles"
  | "sparkles-solid"
  | "speaker-solid"
  | "speaker-wave"
  | "speaker-x-mark"
  | "square-2-stack"
  | "square-3-stack-3d"
  | "squares-2x2"
  | "squares-plus"
  | "star"
  | "star-solid"
  | "stop"
  | "stop-circle"
  | "strikethrough"
  | "student"
  | "sun"
  | "swatch"
  | "table-cells"
  | "tag"
  | "ticket"
  | "timer"
  | "trash"
  | "triangle"
  | "trophy"
  | "truck"
  | "tv"
  | "underline"
  | "user"
  | "user-circle"
  | "user-group"
  | "user-minus"
  | "user-plus"
  | "user-speaking"
  | "users"
  | "variable"
  | "video-camera"
  | "video-camera-slash"
  | "view-columns"
  | "viewfinder-circle"
  | "wallet"
  | "wifi"
  | "window"
  | "wrench"
  | "wrench-screwdriver"
  | "x-circle"
  | "x-mark";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** Icon name from the available icon set */
  name: IconName;
  /** Icon size - defaults to 24px */
  size?: number | string;
  /** Icon color - uses currentColor by default */
  color?: string;
}

// Cache for loaded SVG content with viewBox
const svgCache = new Map<string, { content: string; viewBox: string }>();

// Optional Vite glob imports (guarded for non-Vite environments)
// These return a map from path to an import() function
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const ICON_URL_MODULES:
  | Record<string, () => Promise<{ default: string }>>
  | undefined =
  typeof import.meta !== "undefined" && (import.meta as any).glob
    ? // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      (import.meta as any).glob("../../assets/icons/*.svg")
    : undefined;
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const ICON_RAW_MODULES:
  | Record<string, () => Promise<string | { default: string }>>
  | undefined =
  typeof import.meta !== "undefined" && (import.meta as any).glob
    ? // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      (import.meta as any).glob("../../assets/icons/*.svg", { as: "raw" })
    : undefined;

const normalizeIconName = (n: string): string =>
  n.toLowerCase().replace(/\s+/g, "-");

const basename = (p: string): string => p.split("/").pop() || p;

// Optional Webpack require.context fallback (Storybook/CRA)
let ICON_WEBPACK_URLS: Record<string, string> | undefined;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const ctx: any = (require as any).context(
    "../../assets/icons",
    false,
    /\.svg$/
  );
  ICON_WEBPACK_URLS = (ctx.keys() as string[]).reduce<Record<string, string>>(
    (acc: Record<string, string>, key: string) => {
      acc[key] = ctx(key) as string;
      return acc;
    },
    {}
  );
} catch {
  // no-op in non-webpack environments
}

// Ensure fills/strokes in SVG use currentColor so the `color` prop works
const normalizeSvgToCurrentColor = (svg: string): string =>
  svg
    // Replace fill attributes (excluding none, currentColor, and url())
    .replace(/fill="(?!none|currentColor|url\()[^"]+"/gi, 'fill="currentColor"')
    // Replace stroke attributes (excluding none, currentColor, and url())
    .replace(
      /stroke="(?!none|currentColor|url\()[^"]+"/gi,
      'stroke="currentColor"'
    )
    // Replace CSS fill properties
    .replace(
      /fill\s*:\s*(?!none|currentColor|url\()[^;"']+/gi,
      "fill: currentColor"
    )
    // Replace CSS stroke properties
    .replace(
      /stroke\s*:\s*(?!none|currentColor|url\()[^;"']+/gi,
      "stroke: currentColor"
    )
    // Handle specific hex color patterns that might be missed
    .replace(/stroke="#[0-9a-fA-F]{6}"/gi, 'stroke="currentColor"')
    .replace(/fill="#[0-9a-fA-F]{6}"/gi, 'fill="currentColor"')
    .replace(/stroke="#[0-9a-fA-F]{3}"/gi, 'stroke="currentColor"')
    .replace(/fill="#[0-9a-fA-F]{3}"/gi, 'fill="currentColor"');

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = "currentColor",
  ...props
}) => {
  const [svgContent, setSvgContent] = useState<string>("");
  const [viewBox, setViewBox] = useState<string>("0 0 24 24");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const loadSvg = async () => {
      const iconKey = normalizeIconName(name);
      const rawKey = name.toLowerCase();
      const hyphenKey = iconKey.replace(/_/g, "-");
      const underscoreKey = iconKey.replace(/-/g, "_");
      const candidateBaseNames = Array.from(
        new Set([
          `${iconKey}.svg`,
          `${rawKey}.svg`,
          `${hyphenKey}.svg`,
          `${underscoreKey}.svg`,
        ])
      );

      // For chevron icons, clear cache to ensure color normalization works
      // But skip feedback icons as they should preserve original colors
      const isChevronIcon = iconKey.includes("chevron");
      const isFeedbackIcon = iconKey.startsWith("fb_");
      if (isChevronIcon && !isFeedbackIcon) {
        const cacheCandidates = [iconKey, rawKey, hyphenKey, underscoreKey];
        cacheCandidates.forEach((key) => svgCache.delete(key));
      }

      // Check cache first (any key variant)
      const cacheCandidates = [iconKey, rawKey, hyphenKey, underscoreKey];
      for (const ck of cacheCandidates) {
        if (svgCache.has(ck)) {
          const cached = svgCache.get(ck)!;
          setSvgContent(cached.content);
          setViewBox(cached.viewBox);
          setLoading(false);
          return;
        }
      }

      // Otherwise load
      let resolvedKeyForCache: string | undefined;

      // Continue
      // Check cache first
      if (svgCache.has(iconKey)) {
        const cached = svgCache.get(iconKey)!;
        setSvgContent(cached.content);
        setViewBox(cached.viewBox);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(false);

        // Resolve SVG content robustly across bundlers
        let rawSvgText: string | undefined;

        // Prefer Vite raw modules if available
        if (ICON_RAW_MODULES) {
          const entry = Object.keys(ICON_RAW_MODULES).find((p) =>
            candidateBaseNames.includes(basename(p))
          );
          if (entry) {
            const mod = await ICON_RAW_MODULES[entry]!();
            rawSvgText = typeof mod === "string" ? mod : (mod as any).default;
            resolvedKeyForCache = basename(entry).replace(/\.svg$/, "");
          }
        }

        // Fallback to url modules + fetch
        if (!rawSvgText && ICON_URL_MODULES) {
          const entry = Object.keys(ICON_URL_MODULES).find((p) =>
            candidateBaseNames.includes(basename(p))
          );
          if (entry) {
            const mod = await ICON_URL_MODULES[entry]!();
            const resp = await fetch(mod.default);
            rawSvgText = await resp.text();
            resolvedKeyForCache = basename(entry).replace(/\.svg$/, "");
          }
        }

        // Webpack require.context fallback
        if (!rawSvgText && ICON_WEBPACK_URLS) {
          const entry = Object.keys(ICON_WEBPACK_URLS).find((p) =>
            candidateBaseNames.includes(basename(p))
          );
          if (entry) {
            const url = ICON_WEBPACK_URLS[entry]!;
            const resp = await fetch(url as unknown as string);
            rawSvgText = await resp.text();
            resolvedKeyForCache = basename(entry).replace(/\.svg$/, "");
          }
        }

        // Final fallback: dynamic import path
        if (!rawSvgText) {
          for (const base of candidateBaseNames) {
            try {
              const tryName = base.replace(/\.svg$/, "");
              const svgModule = await import(
                `../../assets/icons/${tryName}.svg`
              );
              const response = await fetch(svgModule.default);
              rawSvgText = await response.text();
              resolvedKeyForCache = tryName;
              break;
            } catch {
              // continue
            }
          }
        }

        const isFlag = iconKey.startsWith("flag-");
        const isFeedback = iconKey.startsWith("fb_");
        const svgText =
          isFlag || isFeedback
            ? rawSvgText || ""
            : normalizeSvgToCurrentColor(rawSvgText || "");

        // Extract the inner content of the SVG (everything between <svg> tags)
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, "image/svg+xml");
        const svgElement = doc.querySelector("svg");

        if (svgElement) {
          // Apply currentColor fixes only for non-flag and non-feedback icons
          if (!iconKey.startsWith("flag-") && !iconKey.startsWith("fb_")) {
            svgElement.querySelectorAll("[stroke]").forEach((el) => {
              const v = el.getAttribute("stroke");
              if (
                v &&
                v !== "none" &&
                v !== "currentColor" &&
                !v.startsWith("url(")
              ) {
                el.setAttribute("stroke", "currentColor");
              }
            });
            svgElement.querySelectorAll("[fill]").forEach((el) => {
              const v = el.getAttribute("fill");
              if (
                v &&
                v !== "none" &&
                v !== "currentColor" &&
                !v.startsWith("url(")
              ) {
                el.setAttribute("fill", "currentColor");
              }
            });
          }
          // Get all child elements and convert to string
          const innerHTML = svgElement.innerHTML;
          // Get the original viewBox or calculate from width/height
          const originalViewBox =
            svgElement.getAttribute("viewBox") ||
            `0 0 ${svgElement.getAttribute("width") || "24"} ${
              svgElement.getAttribute("height") || "24"
            }`;

          // Cache the result with viewBox
          const cacheData = { content: innerHTML, viewBox: originalViewBox };
          const keysToStore = new Set([
            iconKey,
            rawKey,
            hyphenKey,
            underscoreKey,
            resolvedKeyForCache || iconKey,
          ]);
          keysToStore.forEach((k) => svgCache.set(k, cacheData));
          setSvgContent(innerHTML);
          setViewBox(originalViewBox);
        } else {
          throw new Error("Invalid SVG format");
        }
      } catch (err) {
        console.warn(`Failed to load icon "${name}":`, err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadSvg();
  }, [name]);

  if (loading) {
    return (
      <div
        className={cn("flex-shrink-0 animate-pulse bg-gray-200 rounded")}
        style={{ width: size, height: size }}
      />
    );
  }

  if (error || !svgContent) {
    console.warn(`Icon "${name}" not found`);
    return (
      <div
        className={cn(
          "flex-shrink-0 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-500"
        )}
        style={{ width: size, height: size }}
      >
        ?
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("flex-shrink-0")}
      style={{ color }}
      {...props}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

export { Icon };
