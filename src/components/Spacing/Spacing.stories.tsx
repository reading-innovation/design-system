import type { Meta, StoryObj } from "@storybook/react";
import { spacing, radius } from "../../styles/spacing";

const meta: Meta = {
  title: "Design System/Spacing & Radius",
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj;

// Spacing Showcase Component
const SpacingShowcase = ({
  title,
  spacingObj,
}: {
  title: string;
  spacingObj: Record<string, string>;
}) => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Object.entries(spacingObj).map(([key, value]) => (
        <div key={key} className="space-y-2">
          <div className="text-sm font-medium text-gray-700">
            {key}: {value}
          </div>
          <div className="border border-gray-200 p-4 rounded-md bg-gray-50">
            <div className="flex" style={{ gap: value }}>
              <div className="w-8 h-8 bg-blue-400 rounded"></div>
              <div className="w-8 h-8 bg-blue-400 rounded"></div>
              <div className="w-8 h-8 bg-blue-400 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Radius Showcase Component
const RadiusShowcase = () => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold">Border Radius Scale</h3>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Object.entries(radius).map(([key, value]) => (
        <div key={key} className="space-y-2">
          <div className="text-sm font-medium text-gray-700">
            {key}: {value}
          </div>
          <div className="border border-gray-200 p-4 rounded-md bg-gray-50 flex justify-center">
            <div
              className="w-16 h-16 bg-blue-500"
              style={{ borderRadius: value }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const SpacingSystem: Story = {
  render: () => (
    <div className="space-y-12 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Spacing System</h1>
        <p className="text-gray-600">
          Spacing scale based on Figma design tokens
        </p>
      </div>

      {/* Core Spacing Scale */}
      <SpacingShowcase
        title="Core Spacing Scale"
        spacingObj={{
          0: spacing[0],
          0.5: spacing[0.5],
          1: spacing[1],
          1.5: spacing[1.5],
          2: spacing[2],
          2.5: spacing[2.5],
          3: spacing[3],
          3.5: spacing[3.5],
          4: spacing[4],
          5: spacing[5],
          6: spacing[6],
          7: spacing[7],
          8: spacing[8],
          9: spacing[9],
          10: spacing[10],
          11: spacing[11],
          12: spacing[12],
          14: spacing[14],
          16: spacing[16],
          18: spacing[18],
          20: spacing[20],
          24: spacing[24],
          28: spacing[28],
          32: spacing[32],
        }}
      />
    </div>
  ),
};

export const RadiusSystem: Story = {
  render: () => (
    <div className="space-y-12 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Border Radius System</h1>
        <p className="text-gray-600">
          Consistent border radius scale for all components
        </p>
      </div>

      <RadiusShowcase />

      {/* Component Radius Examples */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">Component Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-sm font-medium">Button (radius-md)</div>
            <button className="px-4 py-2 bg-blue-500 text-white radius-md">
              Click me
            </button>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium">Card (radius-lg)</div>
            <div className="p-4 bg-white border radius-lg shadow-sm">
              Card content
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium">Badge (radius-full)</div>
            <span className="px-3 py-1 bg-green-100 text-green-800 radius-full text-sm">
              New
            </span>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const AllSpacingAndRadius: Story = {
  render: () => (
    <div className="space-y-16 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Spacing & Radius System</h1>
        <p className="text-gray-600">
          Complete overview of spacing and radius tokens from Figma
        </p>
      </div>

      {/* Spacing */}
      <div>
        <SpacingShowcase title="Spacing Tokens" spacingObj={spacing} />
      </div>

      {/* Radius */}
      <div>
        <RadiusShowcase />
      </div>
    </div>
  ),
};
