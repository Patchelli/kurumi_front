import Input from "@components/input/input";
import Button from "@components/button/button";
import { useForm } from "react-hook-form";
import React, { useCallback, useMemo, useId, useState, useEffect } from "react";
import { TFilterForm, TFilterPropsTypes, TOptionParams } from "./filter.type";
import { CiSearch } from "react-icons/ci";
import Select from "@components/select/select";
import MultiSelect from "../multiSelect/multiSelect";
import { ItemsType } from "../inputAutoComplete/inputAutoComplete.types";
import { TbFilterPlus } from "react-icons/tb";
import { FiFilter, FiX } from "react-icons/fi";
import ModalFilter from "@components/modals/modalFilter";

const Filter = ({ onFilter, options }: TFilterPropsTypes) => {
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const fixedOptions = useMemo(
    () => options.filter((option) => option.fixed),
    [options]
  );
  const multiSelectId = useId();

  const getInitialValues = useCallback(() => {
    let initialValues: any = {};
    fixedOptions.forEach((option) => {
      if (option.initialValue) {
        initialValues[option.name] = option.initialValue;
      }
    });
    return initialValues;
  }, [fixedOptions]);

  const {
    control,
    watch,
    formState: { errors },
    setValue,
  } = useForm<TFilterForm>({
    defaultValues: {
      options: { ...getInitialValues() },
      selectedOptions: [],
    },
  });

  const selectableOptions = useMemo(
    () =>
      options
        .filter((option) => !option.fixed)
        .map((option) => ({
          label: option.label,
          value: option.name,
        })),
    [options]
  );

  const selectedAndFixedOptions = useMemo(() => {
    const selectedOptions = watch("selectedOptions");
    const selectedFilteredOptions = selectedOptions.map(
      (optionName) => options.find((o) => o.name === optionName)!
    );
    return [...fixedOptions, ...selectedFilteredOptions.filter(Boolean)];
  }, [fixedOptions, options, watch]);

  const renderOptionIcon = useCallback((option: TOptionParams) => {
    switch (option.type) {
      case "inputDate":
      case "input":
      default:
        return <CiSearch height="1.5rem" width="1rem" />;
    }
  }, []);

  const renderFieldByOption = useCallback(
    (option: TOptionParams) => {
      const fieldProps = {
        control,
        errors,
        label: option.label,
        name: `options.${option.name}`,
        placeholder: option.label,
        id: `${option.name}-filter`,
        disabled: option.disabled,
      };

      switch (option.type) {
        case "inputDate":
          return (
            <Input
              {...fieldProps}
              iconLeft={renderOptionIcon(option)}
              maxLength={250}
              type="date"
            />
          );
        case "input":
          return (
            <Input
              {...fieldProps}
              iconLeft={renderOptionIcon(option)}
              maxLength={250}
            />
          );
        case "select":
        case "selectTwoIcons":
          return (
            <Select
              {...fieldProps}
              items={option.items}
              placeholder="Selecione"
            />
          );
        default:
          return (
            <Input
              {...fieldProps}
              name={option.name} // Corrigido para não ter "options."
              iconLeft={renderOptionIcon(option)}
              maxLength={250}
            />
          );
      }
    },
    [control, errors, renderOptionIcon]
  );

  const onSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      onFilter(watch("options"));
      setIsMobileModalOpen(false);
    },
    [onFilter, watch]
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileModalOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleClear = useCallback(() => {
    setValue("options", getInitialValues());
    setValue("selectedOptions", []);
    onFilter(getInitialValues());
  }, [getInitialValues, onFilter, setValue]);

  return (
    <>
      {/* Desktop form */}
      <form
        onSubmit={onSubmit}
        className="hidden md:block w-full"
        role="search"
        aria-label="Filtros de busca"
      >
        <fieldset>
          <legend className="sr-only">Opções de filtro</legend>

          {selectableOptions.length > 0 && (
            <div className="w-[8.5rem] mb-4">
              <label htmlFor={multiSelectId} className="sr-only">
                Adicionar mais filtros
              </label>
              <MultiSelect
                id={multiSelectId}
                control={control}
                errors={errors}
                name="selectedOptions"
                placeholderFixed="Filtrar"
                items={selectableOptions}
                iconLeft={<TbFilterPlus className="size-5 text-neutral-700" />}
              />
            </div>
          )}
          <div className="grid gap-4 grid-cols-10 items-end">
            {selectedAndFixedOptions.map((option) => (
              <div
                key={option.name}
                className={`col-span-${option.size || 12}`}
                style={{
                  gridColumn: `span ${option.size || 12} / span ${
                    option.size || 12
                  }`,
                }}
              >
                {renderFieldByOption(option)}
              </div>
            ))}

            {(!!watch("selectedOptions").length || fixedOptions.length > 0) && (
              <div className="flex gap-2 sm:col-span-2 md:col-span-4 lg:col-span-3 2xl:col-span-2 justify-end">
                <Button
                  description="Limpar"
                  maxWidth="8rem"
                  style="primary-outline"
                  onClick={handleClear}
                  type="button"
                />
                <Button
                  description="Filtrar"
                  maxWidth="8rem"
                  style="primary"
                  type="submit"
                />
              </div>
            )}
          </div>
        </fieldset>
      </form>

      {/* Mobile modal with fields */}
      <ModalFilter
        isOpen={isMobileModalOpen}
        onClose={() => setIsMobileModalOpen(false)}
        title="Filtros"
        onClear={handleClear}
        onApply={() => onSubmit()}
      >
        {selectableOptions.length > 0 && (
          <div className="w-full mb-4">
            <label htmlFor={multiSelectId} className="sr-only">
              Adicionar mais filtros
            </label>
            <MultiSelect
              id={multiSelectId}
              control={control}
              errors={errors}
              name="selectedOptions"
              placeholderFixed="Filtrar"
              items={selectableOptions}
              iconLeft={<TbFilterPlus className="size-5 text-neutral-700" />}
            />
          </div>
        )}

        <div className="grid gap-4 grid-cols-1 md:grid-cols-12 items-end">
          {selectedAndFixedOptions.map((option) => (
            <div
              key={option.name}
              className={`col-span-${option.size || 12}`}
              style={{
                gridColumn: `span ${option.size || 12} / span ${
                  option.size || 12
                }`,
              }}
            >
              {renderFieldByOption(option)}
            </div>
          ))}
        </div>
      </ModalFilter>

      {/* Mobile bottom bar (2 botões) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t bg-white">
        <div className="flex items-center justify-around p-3">
          <button
            type="button"
            aria-label="Limpar filtros"
            onClick={handleClear}
            className="flex flex-col items-center text-neutral-700"
          >
            <FiX className="h-6 w-6" />
            <span className="text-xs mt-1">Limpar</span>
          </button>

          <button
            type="button"
            aria-label="Aplicar filtros"
            onClick={() => setIsMobileModalOpen(true)}
            className="flex flex-col items-center text-primary-600"
          >
            <FiFilter className="h-6 w-6" />
            <span className="text-xs mt-1">Filtrar</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default React.memo(Filter);
