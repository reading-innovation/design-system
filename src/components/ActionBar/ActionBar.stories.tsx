import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ActionBar,
  ActionBarGroup,
  ActionBarButton,
  AudioRecordButton,
  FeedbackLabel,
} from "./ActionBar";

const meta: Meta<typeof ActionBar> = {
  title: "Components/ActionBar",
  component: ActionBar,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "correct", "incorrect"],
      description: "Visual state of the action bar",
    },
    onRecordingStart: {
      action: "recording-started",
      description: "Callback fired when recording starts",
    },
    onRecordingEnd: {
      action: "recording-ended",
      description: "Callback fired when recording ends",
    },
    onPressSubmit: {
      action: "submit-pressed",
      description: "Callback fired when Submit button is pressed",
    },
    onPressContinue: {
      action: "continue-pressed",
      description: "Callback fired when Continue button is pressed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock actions for demonstration
const mockActions = {
  onRecordClick: () => alert("🎤 Recording started!"),
  onNativeAudioClick: () => alert("🔊 Playing native audio..."),
  onLabelClick: () => alert("🏷️ Label feedback clicked!"),
  onSubmitClick: () => alert("📝 Form submitted!"),
  onContinueClick: () => alert("➡️ Continuing to next question..."),
};

export const Default: Story = {
  render: () => (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 bg-gray-50 flex items-center justify-center">
        <div className="text-label-helper">Content Area</div>
      </div>
      <ActionBar variant="default">
        <ActionBarGroup align="left">
          <div></div>
        </ActionBarGroup>

        <ActionBarGroup align="center">
          <AudioRecordButton onRecordClick={mockActions.onRecordClick} />
        </ActionBarGroup>

        <ActionBarGroup align="right">
          <ActionBarButton
            variant="secondary"
            onButtonClick={mockActions.onSubmitClick}
          >
            Submit
          </ActionBarButton>
        </ActionBarGroup>
      </ActionBar>
    </div>
  ),
};

export const Correct: Story = {
  render: () => (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 bg-gray-50 flex items-center justify-center">
        <div className="text-label-helper">Content Area</div>
      </div>
      <ActionBar variant="correct">
        <ActionBarGroup align="left">
          <FeedbackLabel
            content="Native Audio"
            onFeedbackClick={mockActions.onNativeAudioClick}
          />
          <FeedbackLabel
            content="label"
            onFeedbackClick={mockActions.onLabelClick}
          />
        </ActionBarGroup>

        <ActionBarGroup align="center">
          <div></div>
        </ActionBarGroup>

        <ActionBarGroup align="right">
          <ActionBarButton
            variant="success"
            onButtonClick={mockActions.onContinueClick}
          >
            Continue
          </ActionBarButton>
        </ActionBarGroup>
      </ActionBar>
    </div>
  ),
};

export const Incorrect: Story = {
  render: () => (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 bg-gray-50 flex items-center justify-center">
        <div className="text-label-helper">Content Area</div>
      </div>
      <ActionBar variant="incorrect">
        <ActionBarGroup align="left">
          <FeedbackLabel
            content="Native Audio"
            onFeedbackClick={mockActions.onNativeAudioClick}
          />
          <FeedbackLabel
            content="label"
            onFeedbackClick={mockActions.onLabelClick}
          />
        </ActionBarGroup>

        <ActionBarGroup align="center">
          <div></div>
        </ActionBarGroup>

        <ActionBarGroup align="right">
          <ActionBarButton
            variant="error"
            onButtonClick={mockActions.onContinueClick}
          >
            Continue
          </ActionBarButton>
        </ActionBarGroup>
      </ActionBar>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    variant: "default",
    onRecordingStart: undefined,
    onRecordingEnd: undefined,
    onPressSubmit: undefined,
    onPressContinue: undefined,
  },
  render: (args) => (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 bg-gray-50 flex items-center justify-center">
        <div className="text-label-helper">
          Playground - {args.variant} variant
        </div>
      </div>
      <ActionBar
        variant={args.variant}
        onRecordingStart={args.onRecordingStart}
        onRecordingEnd={args.onRecordingEnd}
        onPressSubmit={args.onPressSubmit}
        onPressContinue={args.onPressContinue}
      >
        <ActionBarGroup align="left">
          {args.variant !== "default" && (
            <>
              <FeedbackLabel
                content="Native Audio"
                onFeedbackClick={mockActions.onNativeAudioClick}
              />
              <FeedbackLabel
                content="Label"
                onFeedbackClick={mockActions.onLabelClick}
              />
            </>
          )}
        </ActionBarGroup>

        <ActionBarGroup align="center">
          {args.variant === "default" && (
            <AudioRecordButton onRecordClick={mockActions.onRecordClick} />
          )}
        </ActionBarGroup>

        <ActionBarGroup align="right">
          <ActionBarButton
            variant={
              args.variant === "correct"
                ? "success"
                : args.variant === "incorrect"
                ? "error"
                : "secondary"
            }
            onButtonClick={
              args.variant === "default"
                ? mockActions.onSubmitClick
                : mockActions.onContinueClick
            }
          >
            {args.variant === "default" ? "Submit" : "Continue"}
          </ActionBarButton>
        </ActionBarGroup>
      </ActionBar>
    </div>
  ),
};
