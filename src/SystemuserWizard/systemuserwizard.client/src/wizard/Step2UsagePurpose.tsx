import { Checkbox, Heading, Paragraph, Alert, Tag } from "@digdir/designsystemet-react";
import type { UsagePurpose } from "./types";
import type { TranslationKey } from "../i18n/translations";

interface Step2Props {
  selected: UsagePurpose[];
  onChange: (selected: UsagePurpose[]) => void;
  showValidation: boolean;
  t: (key: TranslationKey) => string;
}

const options: { id: string; value: UsagePurpose; labelKey: TranslationKey; descKey: TranslationKey }[] = [
  { id: "Q3.1", value: "knownServices", labelKey: "optionKnownServices", descKey: "optionKnownServicesDesc" },
  { id: "Q3.2", value: "checkInboxGeneral", labelKey: "optionCheckInboxGeneral", descKey: "optionCheckInboxGeneralDesc" },
];

export function Step2UsagePurpose({ selected, onChange, showValidation, t }: Step2Props) {
  const hasError = showValidation && selected.length === 0;

  function toggle(value: UsagePurpose) {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Heading data-size="xs">{t("step2Title")}</Heading>
        <Paragraph className="mt-2">{t("step2Description")}</Paragraph>
      </div>

      {hasError && (
        <Alert data-color="danger">
          {t("validationSelectAtLeastOne")}
        </Alert>
      )}

      <div className="flex flex-col gap-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-start gap-4 rounded-lg border p-5 transition-colors ${
              selected.includes(option.value)
                ? "border-[var(--ds-color-accent-border-default)] bg-[var(--ds-color-accent-surface-default)]"
                : "border-[var(--ds-color-neutral-border-default)] bg-[var(--ds-color-neutral-surface-default)] hover:bg-[var(--ds-color-neutral-surface-hover)]"
            }`}
          >
            <Checkbox
              value={option.value}
              checked={selected.includes(option.value)}
              onChange={() => toggle(option.value)}
              aria-label={t(option.labelKey)}
            />
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Tag data-size="sm" data-color="neutral" variant="outline">{option.id}</Tag>
                <Paragraph data-size="md" className="font-semibold">
                  {t(option.labelKey)}
                </Paragraph>
              </div>
              <Paragraph data-size="sm">
                {t(option.descKey)}
              </Paragraph>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
