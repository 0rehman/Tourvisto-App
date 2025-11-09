"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CountryOption {
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  name: {
    common: string;
    official: string;
    nativeName?: {
      [languageCode: string]: {
        official: string;
        common: string;
      };
    };
  };
}

interface CustomCountrySelectProps {
  options: CountryOption[];
  placeholder?: string;
  onChangeValue?: (value: string) => void;
  defaultValue?: string;
  value?: string;
  name?: string;
  children?: string;
}

const CountrySelect: React.FC<CustomCountrySelectProps> = ({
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
          <SelectItem className="country-select-item" key={option.name.common} value={option.name.common}>
            <div className="image-wrapper">
              <img src={option?.flags?.svg} alt="Reload Page" className="size-[24px] rounded-full object-cover" />
            </div>
            {option.name.common}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CountrySelect;
