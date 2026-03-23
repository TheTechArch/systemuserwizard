import { useMemo, useState } from "react";
import { Button, Heading, Paragraph, ToggleGroup } from "@digdir/designsystemet-react";
import { useTranslation } from "./i18n/useTranslation";
import type { Language } from "./i18n/translations";
import { Step1ReportingFor } from "./wizard/Step1ReportingFor";
import { Step2UsagePurpose } from "./wizard/Step2UsagePurpose";
import { Step3CustomerRelation } from "./wizard/Step3CustomerRelation";
import { Step3Results } from "./wizard/Step3Results";
import type { WizardState } from "./wizard/types";

type StepId = "reportingFor" | "usagePurpose" | "customerRelation" | "results";

function getSteps(state: WizardState): StepId[] {
  const steps: StepId[] = ["reportingFor"];

  const needsRelationStep =
    state.reportingFor.includes("subsidiaries") ||
    state.reportingFor.includes("customerOfCustomer");

  if (needsRelationStep) {
    steps.push("customerRelation");
  }

  steps.push("usagePurpose");
  steps.push("results");
  return steps;
}

function App() {
  const { t, language, setLanguage } = useTranslation();
  const [stepIndex, setStepIndex] = useState(0);
  const [showValidation, setShowValidation] = useState(false);
  const [wizardState, setWizardState] = useState<WizardState>({
    reportingFor: [],
    usagePurposes: [],
    customerRelations: [],
  });

  const steps = useMemo(() => getSteps(wizardState), [wizardState]);
  const currentStepId = steps[stepIndex];
  const totalSteps = steps.length;
  const isLastStep = stepIndex === totalSteps - 1;

  function isStepValid(stepId: StepId): boolean {
    switch (stepId) {
      case "reportingFor":
        return wizardState.reportingFor.length > 0;
      case "usagePurpose":
        return wizardState.usagePurposes.length > 0;
      case "customerRelation":
        return wizardState.customerRelations.length > 0;
      default:
        return true;
    }
  }

  function handleNext() {
    if (!isStepValid(currentStepId)) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    if (stepIndex < totalSteps - 1) {
      setStepIndex(stepIndex + 1);
    }
  }

  function handlePrevious() {
    setShowValidation(false);
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  }

  function handleStartOver() {
    setStepIndex(0);
    setShowValidation(false);
    setWizardState({ reportingFor: [], usagePurposes: [], customerRelations: [] });
  }

  return (
    <div data-color-scheme="light" data-color="accent" data-size="md">
      <header className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
        <Heading data-size="xs">Altinn</Heading>
        <ToggleGroup
          value={language}
          onChange={(val) => setLanguage(val as Language)}
        >
          <ToggleGroup.Item value="nb">Norsk</ToggleGroup.Item>
          <ToggleGroup.Item value="en">English</ToggleGroup.Item>
        </ToggleGroup>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12">
        <div className="flex flex-col gap-6">
          <div className="text-center">
            <Heading>{t("title")}</Heading>
            <Paragraph className="mt-2">{t("subtitle")}</Paragraph>
          </div>

          <Paragraph data-size="sm" className="text-neutral-500">
            {t("step")} {stepIndex + 1} {t("of")} {totalSteps}
          </Paragraph>

          {currentStepId === "reportingFor" && (
            <Step1ReportingFor
              selected={wizardState.reportingFor}
              onChange={(reportingFor) =>
                setWizardState((prev) => ({ ...prev, reportingFor }))
              }
              showValidation={showValidation}
              t={t}
            />
          )}

          {currentStepId === "usagePurpose" && (
            <Step2UsagePurpose
              selected={wizardState.usagePurposes}
              onChange={(usagePurposes) =>
                setWizardState((prev) => ({ ...prev, usagePurposes }))
              }
              showValidation={showValidation}
              t={t}
            />
          )}

          {currentStepId === "customerRelation" && (
            <Step3CustomerRelation
              selected={wizardState.customerRelations}
              onChange={(customerRelations) =>
                setWizardState((prev) => ({ ...prev, customerRelations }))
              }
              showValidation={showValidation}
              t={t}
            />
          )}

          {currentStepId === "results" && (
            <Step3Results wizardState={wizardState} t={t} />
          )}

          <div className="mt-4 flex gap-4">
            {isLastStep ? (
              <Button variant="secondary" onClick={handleStartOver}>
                {t("startOver")}
              </Button>
            ) : (
              <>
                <Button
                  variant="secondary"
                  disabled={stepIndex === 0}
                  onClick={handlePrevious}
                >
                  {t("previous")}
                </Button>
                <Button onClick={handleNext}>
                  {t("next")}
                </Button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
