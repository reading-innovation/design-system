import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  PageTab,
  ContentTab,
  SegmentedTab,
  PageTabProps,
  ContentTabProps,
  SegmentedTabProps,
} from "./Tab";

const meta: Meta = {
  title: "Components/Tab",
  parameters: {
    layout: "centered",
    docs: { disable: true },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Page: Story = {
  render: () => (
    <div>
      <h3 className="text-lg font-semibold mb-4 text-neutral-900">Page Tabs</h3>
      <div className="flex gap-4">
        <PageTab text="Overview" active onPress={() => {}} />
        <PageTab text="Details" onPress={() => {}} />
        <PageTab text="Settings" onPress={() => {}} />
      </div>
    </div>
  ),
};

export const Content: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-neutral-900">
          Content Tabs
        </h3>
        <div className="flex gap-2">
          <ContentTab text="Tab 1" active onPress={() => {}} />
          <ContentTab text="Tab 2" onPress={() => {}} />
          <ContentTab text="Tab 3" onPress={() => {}} />
        </div>
      </div>
    </div>
  ),
};

export const Segmented: Story = {
  render: () => (
    <div className="space-y-8 p-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-neutral-900">
          Segmented Tabs
        </h3>
        <div className="flex gap-6">
          <SegmentedTab text="All" active onPress={() => {}} />
          <SegmentedTab text="Mentions" alertCount={3} onPress={() => {}} />
          <SegmentedTab text="Unread" alertCount={12} onPress={() => {}} />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 text-neutral-900">
          With Different Alert Counts
        </h3>
        <div className="flex gap-6">
          <SegmentedTab
            text="Active"
            active
            alertCount={1}
            onPress={() => {}}
          />
          <SegmentedTab text="Inactive" alertCount={99} onPress={() => {}} />
          <SegmentedTab text="No Alert" onPress={() => {}} />
        </div>
      </div>
    </div>
  ),
};

// Controls-based Playground stories
export const PageTabPlayground: StoryObj<PageTabProps> = {
  args: {
    text: "Page Tab",
    active: true,
  },
  argTypes: {
    text: {
      control: "text",
      description: "Text to display in the tab",
    },
    active: {
      control: "boolean",
      description: "Active state of the tab",
    },
    onPress: {
      action: "pressed",
      description: "Function called when tab is clicked",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
  render: (args) => (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-neutral-900">
        Page Tab Playground
      </h3>
      <PageTab {...args} />
    </div>
  ),
};

export const ContentTabPlayground: StoryObj<ContentTabProps> = {
  args: {
    text: "Content Tab",
    active: true,
  },
  argTypes: {
    text: {
      control: "text",
      description: "Text to display in the tab",
    },
    active: {
      control: "boolean",
      description: "Active state of the tab",
    },
    onPress: {
      action: "pressed",
      description: "Function called when tab is clicked",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
  render: (args) => (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-neutral-900">
        Content Tab Playground
      </h3>
      <ContentTab {...args} />
    </div>
  ),
};

export const SegmentedTabPlayground: StoryObj<SegmentedTabProps> = {
  args: {
    text: "Tab",
    active: true,
    alertCount: 3,
  },
  argTypes: {
    text: {
      control: "text",
      description: "Text to display in the tab",
    },
    active: {
      control: "boolean",
      description: "Active state of the tab",
    },
    alertCount: {
      control: { type: "number", min: 0, max: 999 },
      description: "Number to display in alert badge (0 hides badge)",
    },
    onPress: {
      action: "pressed",
      description: "Function called when tab is clicked",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
  render: (args) => (
    <div className="p-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 text-neutral-900">
          Segmented Tab Playground
        </h3>
      </div>
      <div className="flex">
        <SegmentedTab {...args} />
      </div>
    </div>
  ),
};
