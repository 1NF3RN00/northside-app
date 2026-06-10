/**
 * Select — Backward-compatible wrapper over Dropdown
 *
 * Purpose: Migrate native select usage to custom Dropdown without API breakage.
 * @deprecated Prefer Dropdown with options array for new code.
 */

"use client";

import { forwardRef, type ReactNode } from "react";

import { Dropdown, type DropdownOption } from "./Dropdown";

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onChange?: (event: { target: { value: string } }) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
  children?: ReactNode;
  "aria-label"?: string;
}

function parseOptions(children: ReactNode): DropdownOption[] {
  const options: DropdownOption[] = [];

  if (!children) return options;

  const childArray = Array.isArray(children) ? children : [children];

  for (const child of childArray) {
    if (
      child &&
      typeof child === "object" &&
      "type" in child &&
      child.type === "option" &&
      "props" in child
    ) {
      const props = child.props as {
        value?: string;
        disabled?: boolean;
        children?: ReactNode;
      };
      options.push({
        value: props.value ?? "",
        label: String(props.children ?? props.value ?? ""),
        disabled: props.disabled,
      });
    }
  }

  return options;
}

const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      disabled,
      className,
      id,
      children,
      "aria-label": ariaLabel,
    },
    ref,
  ) => {
    const options = parseOptions(children);

    return (
      <Dropdown
        ref={ref}
        options={options}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(nextValue) =>
          onChange?.({ target: { value: nextValue } })
        }
        disabled={disabled}
        className={className}
        id={id}
        aria-label={ariaLabel}
        inputSize="sm"
      />
    );
  },
);

Select.displayName = "Select";

export { Select };
