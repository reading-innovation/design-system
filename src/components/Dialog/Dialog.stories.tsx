import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Button } from "../Button/Button";

const meta: Meta<typeof Dialog> = {
  title: "Components/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
    docs: { disable: true },
  },
  argTypes: {
    open: { control: "boolean" },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl", "full"],
    },
    variant: {
      control: { type: "select" },
      options: ["default", "success", "warning"],
    },
    actionsOrientation: {
      control: { type: "radio" },
      options: ["horizontal", "vertical"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const VerticalActions: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Vertical Actions"
        description="A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made."
        action1Text="Confirm"
        action2Text="Cancel"
        onPressAction1={() => setOpen(false)}
        onPressAction2={() => setOpen(false)}
        actionsOrientation="vertical"
      ></Dialog>
    );
  },
};

export const HorizontalActions: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Horizontal Actions"
        description="A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made."
        action1Text="Confirm"
        action2Text="Cancel"
        onPressAction1={() => setOpen(false)}
        onPressAction2={() => setOpen(false)}
        actionsOrientation="horizontal"
      ></Dialog>
    );
  },
};

export const Playground: Story = {
  args: {
    size: "md",
    variant: "default",
    actionsOrientation: "horizontal",
    centered: true,
    showCloseButton: true,
    title: "Dialog Title",
    description:
      "A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made.",
    action1Text: "Confirm",
    action2Text: "Cancel",
    iconName: "fb_success",
  },
  render: (args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <div className="space-y-4">
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          onPressAction1={() => setOpen(false)}
          onPressAction2={() => setOpen(false)}
        ></Dialog>
      </div>
    );
  },
};
