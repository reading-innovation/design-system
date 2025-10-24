import type { Meta, StoryObj } from "@storybook/react";
import { elevation } from "../../styles/elevation";

const meta: Meta = {
  title: "Design System/Elevation",
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj;

// Elevation Showcase Component
const ElevationCard = ({
  tokenName,
  shadow,
  title,
  description,
}: {
  tokenName: string;
  shadow: string;
  title: string;
  description?: string;
}) => (
  <div
    className="bg-white p-6 rounded-lg border border-gray-100 flex flex-col justify-center items-center text-center min-h-[120px]"
    style={{ boxShadow: shadow }}
  >
    <div className="text-lg font-semibold text-gray-900 mb-1">{title}</div>
    <div className="text-sm text-gray-500 font-mono mb-2">{tokenName}</div>
    {description && (
      <div className="text-xs text-gray-400 max-w-[200px]">{description}</div>
    )}
  </div>
);

export const ElevationSystem: Story = {
  render: () => (
    <div className="space-y-12 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Elevation</h1>
        <p className="text-gray-600">
          Shadow tokens based on Figma design system for creating visual
          hierarchy and depth
        </p>
      </div>

      {/* Figma Shadow Tokens */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Shadow Tokens</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ElevationCard
            tokenName="shadow-raised"
            shadow={elevation["shadow-raised"]}
            title="Raised"
            description="For cards and buttons"
          />
          <ElevationCard
            tokenName="shadow-overlay"
            shadow={elevation["shadow-overlay"]}
            title="Overlay"
            description="For modals, dropdowns, and floating elements"
          />
          <ElevationCard
            tokenName="shadow-highlight"
            shadow={elevation["shadow-highlight"]}
            title="Highlight"
            description="For highlight and special emphasis"
          />
        </div>
      </div>

      {/* Usage Examples */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Usage Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card Example */}
          <div className="space-y-4">
            <h4 className="text-base font-medium">Cards & Buttons</h4>
            <div className="space-y-3">
              <div
                className="p-4 bg-white border rounded-lg"
                style={{ boxShadow: elevation["shadow-raised"] }}
              >
                <div className="text-sm font-medium">
                  Card with Raised Shadow
                </div>
                <div className="text-xs text-gray-500">shadow-raised</div>
              </div>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded-md w-full"
                style={{ boxShadow: elevation["shadow-raised"] }}
              >
                Button with Raised Shadow
              </button>
            </div>
          </div>

          {/* Floating Elements Example */}
          <div className="space-y-4">
            <h4 className="text-base font-medium">Floating Elements</h4>
            <div className="space-y-3">
              <div
                className="p-4 bg-white border rounded-lg"
                style={{ boxShadow: elevation["shadow-overlay"] }}
              >
                <div className="text-sm font-medium">Modal Dialog</div>
                <div className="text-xs text-gray-500">shadow-overlay</div>
              </div>
              <div
                className="p-3 bg-white border rounded-lg"
                style={{ boxShadow: elevation["shadow-overlay"] }}
              >
                <div className="text-sm font-medium">Dropdown Menu</div>
                <div className="text-xs text-gray-500">shadow-overlay</div>
              </div>
            </div>
          </div>

          {/* Highlight Example */}
          <div className="space-y-4">
            <h4 className="text-base font-medium">Special Emphasis</h4>
            <div className="space-y-3">
              <div
                className="p-4 bg-white border rounded-lg"
                style={{ boxShadow: elevation["shadow-highlight"] }}
              >
                <div className="text-sm font-medium">Highlighted Element</div>
                <div className="text-xs text-gray-500">shadow-highlight</div>
              </div>
              <div
                className="p-4 bg-white border rounded-lg"
                style={{ boxShadow: elevation["shadow-highlight"] }}
              >
                <div className="text-sm font-medium">Featured Content</div>
                <div className="text-xs text-gray-500">shadow-highlight</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const AllShadows: Story = {
  render: () => (
    <div className="space-y-12 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">All Shadow Tokens</h1>
        <p className="text-gray-600">
          Complete overview of Figma shadow tokens
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Object.entries(elevation).map(([tokenName, shadow]) => (
          <ElevationCard
            key={tokenName}
            tokenName={tokenName}
            shadow={shadow}
            title={tokenName
              .replace("shadow-", "")
              .replace(/^\w/, (c) => c.toUpperCase())}
          />
        ))}
      </div>
    </div>
  ),
};
