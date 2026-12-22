import type { Meta, StoryObj } from "@storybook/react";
import Dashboard from "./dashboard/Dashboard";

const meta: Meta<typeof Dashboard> = {
  title: "Pages/User management dashboard",
  component: Dashboard,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "High-fidelity dashboard built with Moon React components (Avatar, Button, IconButton, Input, Select, Table, Tag, SegmentedControl, LinearProgress, Pagination). Charts, sidebar and the date range picker have no Moon React component, so they are composed from Moon tokens following the Moon Figma example frames.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Dashboard>;

export const Default: Story = {};

/** Matches the Figma frame: date range picker opened over the charts. */
export const DatePickerOpen: Story = {
  args: { datePickerOpen: true },
};
