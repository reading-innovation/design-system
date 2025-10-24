import type { Meta, StoryObj } from "@storybook/react";
import {
  typography,
  semanticTypography,
  fontFamilies,
} from "../../styles/typography";

const meta: Meta = {
  title: "Design System/Typography",
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj;

export const TitleStyles: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Title Styles</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Title Large</h3>
        <div className="space-y-2">
          <p className="text-title-lg-b">Title Large Bold (56px, 700)</p>
          <p className="text-title-lg-m">Title Large Medium (56px, 500)</p>
          <p className="text-title-lg-r">Title Large Regular (56px, 400)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Title 1</h3>
        <div className="space-y-2">
          <p className="text-title1-b">Title 1 Bold (40px, 700)</p>
          <p className="text-title1-m">Title 1 Medium (40px, 500)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Title 2</h3>
        <div className="space-y-2">
          <p className="text-title2-b">Title 2 Bold (36px, 700)</p>
          <p className="text-title2">Title 2 Regular (36px, 400)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Title 3</h3>
        <div className="space-y-2">
          <p className="text-title3-b">Title 3 Bold (32px, 700)</p>
          <p className="text-title3-m">Title 3 Medium (32px, 500)</p>
          <p className="text-title3">Title 3 Regular (32px, 400)</p>
        </div>
      </div>
    </div>
  ),
};

export const HeadlineStyles: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Headline Styles</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Headline 1</h3>
        <div className="space-y-2">
          <p className="text-headline1-b">Headline 1 Bold (28px, 700)</p>
          <p className="text-headline1-m">Headline 1 Medium (28px, 500)</p>
          <p className="text-headline1">Headline 1 Regular (28px, 400)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Headline 2</h3>
        <div className="space-y-2">
          <p className="text-headline2-b">Headline 2 Bold (24px, 700)</p>
          <p className="text-headline2-m">Headline 2 Medium (24px, 500)</p>
          <p className="text-headline2">Headline 2 Regular (24px, 400)</p>
        </div>
      </div>
    </div>
  ),
};

export const HeadingStyles: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Heading Styles</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Heading 1</h3>
        <div className="space-y-2">
          <p className="text-heading1-b">Heading 1 Bold (20px, 700)</p>
          <p className="text-heading1-m">Heading 1 Medium (20px, 500)</p>
          <p className="text-heading1">Heading 1 Regular (20px, 400)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Heading 2</h3>
        <div className="space-y-2">
          <p className="text-heading2-b">Heading 2 Bold (18px, 700)</p>
          <p className="text-heading2-m">Heading 2 Medium (18px, 500)</p>
          <p className="text-heading2">Heading 2 Regular (18px, 400)</p>
        </div>
      </div>
    </div>
  ),
};

export const BodyStyles: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Body Styles</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Body 1 (16px)</h3>
        <div className="space-y-2">
          <p className="text-body1-b">Body 1 Bold (16px, 700)</p>
          <p className="text-body1-sb">Body 1 Semi Bold (16px, 600)</p>
          <p className="text-body1-m">Body 1 Medium (16px, 500)</p>
          <p className="text-body1">Body 1 Regular (16px, 400)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Body 2 (14px)</h3>
        <div className="space-y-2">
          <p className="text-body2-b">Body 2 Bold (14px, 700)</p>
          <p className="text-body2-sb">Body 2 Semi Bold (14px, 600)</p>
          <p className="text-body2-m">Body 2 Medium (14px, 500)</p>
          <p className="text-body2">Body 2 Regular (14px, 400)</p>
        </div>
      </div>
    </div>
  ),
};

export const CaptionStyles: Story = {
  render: () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Caption Styles</h2>
      <h3 className="text-lg font-bold text-gray-700">Caption (12px)</h3>
      <div className="space-y-2">
        <p className="text-caption-b">Caption Bold (12px, 700)</p>
        <p className="text-caption-m">Caption Medium (12px, 500)</p>
        <p className="text-caption">Caption Regular (12px, 400)</p>
      </div>
    </div>
  ),
};

export const FontFamilies: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Font Families</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Noto Sans (Default)</h3>
        <div className="space-y-2">
          <p className="font-sans text-body1">
            The quick brown fox jumps over the lazy dog.
          </p>
          <p className="font-sans text-body1">
            빠른 갈색 여우가 게으른 개를 뛰어넘습니다.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700">Noto Sans KR</h3>
        <div className="space-y-2">
          <p className="font-sans-kr text-body1">
            The quick brown fox jumps over the lazy dog.
          </p>
          <p className="font-sans-kr text-body1">
            빠른 갈색 여우가 게으른 개를 뛰어넘습니다.
          </p>
        </div>
      </div>
    </div>
  ),
};

export const TypographyTokens: Story = {
  render: () => (
    <div className="space-y-12 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Typography Token System</h1>
        <p className="text-gray-600">
          Design system typography tokens with semantic naming and usage
          examples
        </p>
      </div>

      {/* Display Styles */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">Display Styles</h2>
        <div className="space-y-4">
          {Object.entries(typography.display).map(([key, style]) => (
            <div key={key} className="space-y-2">
              <div
                className="font-bold"
                style={{
                  fontSize: style.fontSize,
                  lineHeight: style.lineHeight,
                  letterSpacing: style.letterSpacing,
                  fontWeight: style.fontWeight,
                }}
              >
                Display {key.toUpperCase()}
              </div>
              <div className="text-sm text-gray-500 font-mono">
                display.{key}: {style.fontSize} / {style.lineHeight} /{" "}
                {style.letterSpacing}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Semantic Typography */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">
          Semantic Typography
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Navigation</h3>
            <div
              className="p-4 bg-gray-50 rounded-lg"
              style={{
                fontSize: semanticTypography.nav.primary.fontSize,
                lineHeight: semanticTypography.nav.primary.lineHeight,
                fontWeight: semanticTypography.nav.primary.fontWeight,
              }}
            >
              Primary Navigation Item
            </div>
            <div
              className="p-4 bg-gray-50 rounded-lg"
              style={{
                fontSize: semanticTypography.nav.secondary.fontSize,
                lineHeight: semanticTypography.nav.secondary.lineHeight,
                fontWeight: semanticTypography.nav.secondary.fontWeight,
              }}
            >
              Secondary Navigation Item
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Forms</h3>
            <div className="space-y-2">
              <label
                className="block"
                style={{
                  fontSize: semanticTypography.label.fontSize,
                  lineHeight: semanticTypography.label.lineHeight,
                  fontWeight: semanticTypography.label.fontWeight,
                }}
              >
                Form Label
              </label>
              <input
                className="w-full p-2 border rounded"
                placeholder="Placeholder text"
                style={{
                  fontSize: semanticTypography.placeholder.fontSize,
                  lineHeight: semanticTypography.placeholder.lineHeight,
                }}
              />
              <div
                className="text-red-500"
                style={{
                  fontSize: semanticTypography.error.fontSize,
                  lineHeight: semanticTypography.error.lineHeight,
                }}
              >
                Error message
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Cards</h3>
            <div className="p-4 bg-white border rounded-lg shadow-sm">
              <div
                className="mb-2"
                style={{
                  fontSize: semanticTypography.cardTitle.fontSize,
                  lineHeight: semanticTypography.cardTitle.lineHeight,
                  fontWeight: semanticTypography.cardTitle.fontWeight,
                }}
              >
                Card Title
              </div>
              <div
                className="mb-2 text-gray-600"
                style={{
                  fontSize: semanticTypography.cardSubtitle.fontSize,
                  lineHeight: semanticTypography.cardSubtitle.lineHeight,
                  fontWeight: semanticTypography.cardSubtitle.fontWeight,
                }}
              >
                Card Subtitle
              </div>
              <div
                style={{
                  fontSize: semanticTypography.cardBody.fontSize,
                  lineHeight: semanticTypography.cardBody.lineHeight,
                  fontWeight: semanticTypography.cardBody.fontWeight,
                }}
              >
                Card body text with longer content to demonstrate line height
                and readability.
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Buttons & Badges</h3>
            <div className="space-y-3">
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded"
                style={{
                  fontSize: semanticTypography.buttonPrimary.fontSize,
                  lineHeight: semanticTypography.buttonPrimary.lineHeight,
                  fontWeight: semanticTypography.buttonPrimary.fontWeight,
                }}
              >
                Primary Button
              </button>
              <div className="flex space-x-2">
                <span
                  className="px-2 py-1 bg-green-100 text-green-800 rounded"
                  style={{
                    fontSize: semanticTypography.badge.fontSize,
                    lineHeight: semanticTypography.badge.lineHeight,
                    fontWeight: semanticTypography.badge.fontWeight,
                  }}
                >
                  Badge
                </span>
                <span
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded"
                  style={{
                    fontSize: semanticTypography.tag.fontSize,
                    lineHeight: semanticTypography.tag.lineHeight,
                    fontWeight: semanticTypography.tag.fontWeight,
                  }}
                >
                  Tag
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Font Families */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">Font Families</h2>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-semibold mb-2">
              Noto Sans (Default)
            </div>
            <div className="font-sans text-body1 mb-2">
              The quick brown fox jumps over the lazy dog. 0123456789
            </div>
            <div className="font-sans text-body1">
              빠른 갈색 여우가 게으른 개를 뛰어넘습니다. 가나다라마바사
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-semibold mb-2">Noto Sans KR</div>
            <div className="font-sans-kr text-body1 mb-2">
              The quick brown fox jumps over the lazy dog. 0123456789
            </div>
            <div className="font-sans-kr text-body1">
              빠른 갈색 여우가 게으른 개를 뛰어넘습니다. 가나다라마바사
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-semibold mb-2">Monospace</div>
            <div className="font-mono text-body1">
              const greeting = "Hello, World!"; console.log(greeting);
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const AllTypographyStyles: Story = {
  render: () => (
    <div className="space-y-12">
      <div>
        <h1 className="text-title-lg-b mb-4">Complete Typography System</h1>
        <p className="text-body1 text-base-content mb-8">
          This showcases all available typography styles in your design system.
        </p>
      </div>

      {/* Title Styles */}
      <div>
        <h2 className="text-headline1-b mb-4">Title Styles</h2>
        <div className="space-y-2">
          <p className="text-title-lg-b">Title Large Bold</p>
          <p className="text-title1-b">Title 1 Bold</p>
          <p className="text-title2-b">Title 2 Bold</p>
          <p className="text-title3-b">Title 3 Bold</p>
        </div>
      </div>

      {/* Headline Styles */}
      <div>
        <h2 className="text-headline1-b mb-4">Headline Styles</h2>
        <div className="space-y-2">
          <p className="text-headline1-b">Headline 1 Bold</p>
          <p className="text-headline2-b">Headline 2 Bold</p>
        </div>
      </div>

      {/* Heading Styles */}
      <div>
        <h2 className="text-headline1-b mb-4">Heading Styles</h2>
        <div className="space-y-2">
          <p className="text-heading1-b">Heading 1 Bold</p>
          <p className="text-heading2-b">Heading 2 Bold</p>
        </div>
      </div>

      {/* Body Styles */}
      <div>
        <h2 className="text-headline1-b mb-4">Body Styles</h2>
        <div className="space-y-2">
          <p className="text-body1-b">Body 1 Bold</p>
          <p className="text-body1">Body 1 Regular</p>
          <p className="text-body2-b">Body 2 Bold</p>
          <p className="text-body2">Body 2 Regular</p>
        </div>
      </div>

      {/* Caption Styles */}
      <div>
        <h2 className="text-headline1-b mb-4">Caption Styles</h2>
        <div className="space-y-2">
          <p className="text-caption-b">Caption Bold</p>
          <p className="text-caption">Caption Regular</p>
        </div>
      </div>
    </div>
  ),
};
