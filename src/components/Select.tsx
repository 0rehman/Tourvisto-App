"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  options: Option[];
  placeholder?: string;
  onChangeValue?: (value: string) => void;
  defaultValue?: string;
  value?: string;
  name?: string;
  children?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  placeholder = "Select an option",
  onChangeValue,
  defaultValue,
  value,
  name,
}) => {
  return (
    <Select
      onValueChange={(value) => {
        if (onChangeValue) onChangeValue(value);
      }}
      defaultValue={defaultValue}
      value={value}
      name={name}
    >
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CustomSelect;
