"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import CustomSelect from "../Select";
import { FieldGroup } from "../ui/field";
import FormField from "../form-field";
import { TripPlanData, tripPlanSchema } from "@/schema/create-trips-form";
import { Input } from "../ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";
import buttonIcon from "@/assets/images/mynaui_sparkles.svg";
import { budgetOptions, groupTypeOptions, interestOptions, travelStyleOptions } from "@/constant";
import CountrySelect from "../country-select";

export default function CreateTripForm() {
  const form = useForm<TripPlanData>({
    resolver: zodResolver(tripPlanSchema),
    defaultValues: {
      country: "",
      duration: "",
      groupType: "",
      travelStyle: "",
      interests: "",
      budgetEstimate: "",
    },
  });

  const [countries, setCountries] = React.useState([]);

  const fetchCountries = async () => {
    try {
      const response = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
      const data = await response.json();
      setCountries(data);
    } catch (error) {
      console.error('error', error);
    }
  };

  const handleCreateTrips = async (data: any) => {
    console.log('data', data);
    form.reset();
  };

  React.useEffect(() => {
    fetchCountries();
  }, []);

  return <div className="form-wrapper max-w-[700px] w-full mx-auto">
    <form id="create-trip-form" onSubmit={form.handleSubmit(handleCreateTrips)}>
      <FieldGroup className="gap-y-6">
        <Controller
          name="country"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Country" labelId="country" fieldState={fieldState}>
              <CountrySelect
                name={field.name}
                value={field.value}
                onChangeValue={field.onChange}
                options={countries}
              />
            </FormField>
          )}
        />
        <Controller
          name="duration"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Duration" labelId="duration" fieldState={fieldState}>
              <Input id="duration" {...field} placeholder="Enter number of days (e.g., 5, 12)" />
            </FormField>
          )}
        />
        <Controller
          name="groupType"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Group Type" labelId="group-type" fieldState={fieldState}>
              <CustomSelect
                name={field.name}
                value={field.value}
                onChangeValue={field.onChange}
                options={groupTypeOptions}
                placeholder="Select a group type"
              />
            </FormField>
          )}
        />
        <Controller
          name="travelStyle"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Travel style" labelId="travel-style" fieldState={fieldState}>
              <CustomSelect
                name={field.name}
                value={field.value}
                onChangeValue={field.onChange}
                options={travelStyleOptions}
                placeholder="Select your travel style"
              />
            </FormField>
          )}
        />
        <Controller
          name="interests"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Interests" labelId="interests" fieldState={fieldState}>
              <CustomSelect
                name={field.name}
                value={field.value}
                onChangeValue={field.onChange}
                options={interestOptions}
                placeholder="Select your Interest"
              />
            </FormField>
          )}
        />
        <Controller
          name="budgetEstimate"
          control={form.control}
          render={({ field, fieldState }) => (
            <FormField label="Budget Estimate" labelId="budget-estimates" fieldState={fieldState}>
              <CustomSelect
                name={field.name}
                value={field.value}
                onChangeValue={field.onChange}
                options={budgetOptions}
                placeholder="Select your budget preference"
              />
            </FormField>
          )}
        />
      </FieldGroup>
      <fieldset className="my-6">
        <Label variant="custom">Location on map</Label>
        <div className="min-h-[200px] max-w-full w-full mt-[8px]">
          <iframe
            width="100%"
            height="200"
            loading="lazy"
            src="https://www.google.com/maps?q=PLACE%20OR%20COORDINATES&output=embed">
          </iframe>
        </div>
      </fieldset>
      <div className="button_wrap mt-6 w-full">
        <Button type="submit" id="create-trip-form" className="w-full">
          <img src={buttonIcon.src} alt="icon" />
          Generate a trip
        </Button>
      </div>
    </form>
  </div>
};