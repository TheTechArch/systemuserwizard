import { Heading, Paragraph, Link, Divider, Alert } from "@digdir/designsystemet-react";
import type { WizardState, ReportingFor, CustomerRelation } from "./types";
import type { TranslationKey } from "../i18n/translations";

interface Step3Props {
  wizardState: WizardState;
  t: (key: TranslationKey) => string;
}

interface GuidanceStep {
  titleKey: TranslationKey;
  descKey: TranslationKey;
  linkKey: TranslationKey;
  linkTextKey: TranslationKey;
  scope?: string;
  bullets?: TranslationKey[];
}

const agentRelations: CustomerRelation[] = ["accountant", "auditor", "businessManager", "differentPackages"];

const agentRelationLabelKeys: Partial<Record<CustomerRelation, TranslationKey>> = {
  accountant: "resultAgentRelationAccountant",
  auditor: "resultAgentRelationAuditor",
  businessManager: "resultAgentRelationBusinessManager",
  differentPackages: "resultAgentRelationDifferentPackages",
};

const sectionHeadingKeys: Record<ReportingFor, TranslationKey> = {
  ownOrg: "tabOwnOrg",
  subsidiaries: "tabSubsidiaries",
  cloudCustomer: "tabCloudCustomer",
  localCustomer: "tabLocalCustomer",
  customerOfCustomer: "tabCustomerOfCustomer",
};

function getPackagesDescKey(state: WizardState): TranslationKey {
  const hasKnown = state.usagePurposes.includes("knownServices");
  const hasGeneral = state.usagePurposes.includes("checkInboxGeneral");

  if (hasKnown && hasGeneral) return "resultIdentifyPackagesDescBoth";
  if (hasGeneral) return "resultIdentifyPackagesDescGeneral";
  return "resultIdentifyPackagesDescKnown";
}

function getCommonSteps(state: WizardState): GuidanceStep[] {
  return [
    {
      titleKey: "resultMaskinportenAgreement",
      descKey: "resultMaskinportenAgreementDesc",
      linkKey: "resultMaskinportenAgreementLink",
      linkTextKey: "resultMaskinportenAgreementLinkText",
      scope: "altinn:authentication/systemregister.write\naltinn:authentication/systemuser.request.write",
    },
    {
      titleKey: "resultRegisterClient",
      descKey: "resultRegisterClientDesc",
      linkKey: "resultRegisterClientLink",
      linkTextKey: "resultRegisterClientLinkText",
    },
    {
      titleKey: "resultIdentifyPackages",
      descKey: getPackagesDescKey(state),
      linkKey: "resultIdentifyPackagesLink",
      linkTextKey: "resultIdentifyPackagesLinkText",
    },
  ];
}

function getCategorySpecificSteps(category: ReportingFor, state: WizardState): GuidanceStep[] {
  const needsAgentUsers = state.customerRelations.some((r) => agentRelations.includes(r));
  const agentBullets = state.customerRelations
    .filter((r) => agentRelations.includes(r))
    .map((r) => agentRelationLabelKeys[r]!);
  const onlySamePackages = state.customerRelations.length === 1 && state.customerRelations[0] === "samePackages";

  switch (category) {
    case "ownOrg":
      return [
        {
          titleKey: "resultOwnOrgRequest",
          descKey: "resultOwnOrgRequestDesc",
          linkKey: "resultOwnOrgRequestLink",
          linkTextKey: "resultOwnOrgRequestLinkText",
        },
        {
          titleKey: "resultOwnOrgApprove",
          descKey: "resultOwnOrgApproveDesc",
          linkKey: "resultOwnOrgApproveLink",
          linkTextKey: "resultOwnOrgApproveLinkText",
        },
        {
          titleKey: "resultOwnOrgUseToken",
          descKey: "resultOwnOrgUseTokenDesc",
          linkKey: "resultOwnOrgUseTokenLink",
          linkTextKey: "resultOwnOrgUseTokenLinkText",
        },
      ];
    case "subsidiaries": {
      if (onlySamePackages) {
        return [
          {
            titleKey: "resultSubsidiariesSamePackages",
            descKey: "resultSubsidiariesSamePackagesDesc",
            linkKey: "resultSubsidiariesSamePackagesLink",
            linkTextKey: "resultSubsidiariesSamePackagesLinkText",
          },
        ];
      }
      const steps: GuidanceStep[] = [];
      if (needsAgentUsers) {
        steps.push({
          titleKey: "resultAgentSystemUsers",
          descKey: "resultAgentSystemUsersDesc",
          linkKey: "resultAgentSystemUsersLink",
          linkTextKey: "resultAgentSystemUsersLinkText",
          bullets: agentBullets,
        });
      }
      steps.push({
        titleKey: "resultSubsidiariesRequest",
        descKey: "resultSubsidiariesRequestDesc",
        linkKey: "resultSubsidiariesRequestLink",
        linkTextKey: "resultSubsidiariesRequestLinkText",
      });
      return steps;
    }
    case "cloudCustomer":
      return [
        {
          titleKey: "resultCloudCustomerRequest",
          descKey: "resultCloudCustomerRequestDesc",
          linkKey: "resultCloudCustomerRequestLink",
          linkTextKey: "resultCloudCustomerRequestLinkText",
        },
      ];
    case "customerOfCustomer": {
      const steps: GuidanceStep[] = [];
      if (needsAgentUsers) {
        steps.push({
          titleKey: "resultAgentSystemUsers",
          descKey: "resultAgentSystemUsersDesc",
          linkKey: "resultAgentSystemUsersLink",
          linkTextKey: "resultAgentSystemUsersLinkText",
          bullets: agentBullets,
        });
      }
      steps.push({
        titleKey: "resultCustomerOfCustomerDelegate",
        descKey: "resultCustomerOfCustomerDelegateDesc",
        linkKey: "resultCustomerOfCustomerDelegateLink",
        linkTextKey: "resultCustomerOfCustomerDelegateLinkText",
      });
      return steps;
    }
    case "localCustomer":
      return [];
  }
}

function getLocalCustomerSteps(_state: WizardState): GuidanceStep[] {
  return [
    {
      titleKey: "resultLocalMaskinportenAgreement",
      descKey: "resultLocalMaskinportenAgreementDesc",
      linkKey: "resultLocalMaskinportenAgreementLink",
      linkTextKey: "resultLocalMaskinportenAgreementLinkText",
      scope: "altinn:authentication/systemregister.write\naltinn:authentication/systemuser.request.write",
    },
    {
      titleKey: "resultLocalRegisterClient",
      descKey: "resultLocalRegisterClientDesc",
      linkKey: "resultLocalRegisterClientLink",
      linkTextKey: "resultLocalRegisterClientLinkText",
    },
    {
      titleKey: "resultLocalRegisterSystem",
      descKey: "resultLocalRegisterSystemDesc",
      linkKey: "resultLocalRegisterSystemLink",
      linkTextKey: "resultLocalRegisterSystemLinkText",
    },
    {
      titleKey: "resultLocalSendRequest",
      descKey: "resultLocalSendRequestDesc",
      linkKey: "resultLocalSendRequestLink",
      linkTextKey: "resultLocalSendRequestLinkText",
    },
    {
      titleKey: "resultLocalApprove",
      descKey: "resultLocalApproveDesc",
      linkKey: "resultLocalApproveLink",
      linkTextKey: "resultLocalApproveLinkText",
    },
    {
      titleKey: "resultLocalUseToken",
      descKey: "resultLocalUseTokenDesc",
      linkKey: "resultLocalUseTokenLink",
      linkTextKey: "resultLocalUseTokenLinkText",
    },
  ];
}

function GuidanceList({ steps, t, startIndex = 1 }: { steps: GuidanceStep[]; t: Step3Props["t"]; startIndex?: number }) {
  return (
    <ol className="m-0 flex list-none flex-col gap-4 p-0">
      {steps.map((step, index) => (
        <li
          key={step.titleKey}
          className="flex gap-5 rounded-lg border border-[var(--ds-color-neutral-border-default)] bg-[var(--ds-color-neutral-surface-default)] p-5"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ds-color-accent-surface-default)] font-semibold text-[var(--ds-color-accent-text-default)]">
            {startIndex + index}
          </div>
          <div className="flex flex-col gap-2">
            <Heading data-size="2xs">{t(step.titleKey)}</Heading>
            <Paragraph data-size="sm">{t(step.descKey)}</Paragraph>
            {step.bullets && step.bullets.length > 0 && (
              <ul className="m-0 mt-1 flex list-none flex-col gap-1 p-0">
                {step.bullets.map((bulletKey) => (
                  <li key={bulletKey} className="flex items-center gap-2 text-sm">
                    <span className="text-[var(--ds-color-accent-text-default)]">•</span>
                    {t(bulletKey)}
                  </li>
                ))}
              </ul>
            )}
            {step.scope && (
              <div className="mt-1 flex flex-col gap-1">
                {step.scope.split("\n").map((s) => (
                  <code key={s} className="inline-block w-fit rounded bg-[var(--ds-color-neutral-surface-hover)] px-2 py-1 text-sm">
                    {s}
                  </code>
                ))}
              </div>
            )}
            <Link
              href={t(step.linkKey)}
              target="_blank"
              rel="noopener noreferrer"
              data-size="sm"
            >
              {t(step.linkTextKey)} ↗
            </Link>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Step3Results({ wizardState, t }: Step3Props) {
  const selectedCategories = wizardState.reportingFor;
  const hasLocalCustomer = selectedCategories.includes("localCustomer");
  const nonLocalCategories = selectedCategories.filter((c) => c !== "localCustomer");
  const showCommonSection = nonLocalCategories.length > 0;
  const commonSteps = getCommonSteps(wizardState);

  // When local customer is the only selection, show its full standalone steps
  if (hasLocalCustomer && nonLocalCategories.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <Heading data-size="xs">{t("resultTitle")}</Heading>
          <Paragraph className="mt-2">{t("resultDescription")}</Paragraph>
        </div>
        <Alert data-color="warning">
          {t("resultLocalSecurityWarning")}
        </Alert>
        <Alert data-color="info">
          {t("resultLocalVendorRecommendation")}
        </Alert>
        <GuidanceList steps={getLocalCustomerSteps(wizardState)} t={t} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Heading data-size="xs">{t("resultTitle")}</Heading>
        <Paragraph className="mt-2">{t("resultDescription")}</Paragraph>
      </div>

      {showCommonSection && (
        <section className="flex flex-col gap-4">
          {hasLocalCustomer && (
            <Heading data-size="sm">{t("resultCommonSetup")}</Heading>
          )}
          <GuidanceList steps={commonSteps} t={t} />
        </section>
      )}

      {nonLocalCategories.map((category) => {
        const specificSteps = getCategorySpecificSteps(category, wizardState);
        return (
          <section key={category} className="flex flex-col gap-4">
            {(nonLocalCategories.length > 1 || hasLocalCustomer) && (
              <>
                <Divider />
                <Heading data-size="sm">{t(sectionHeadingKeys[category])}</Heading>
              </>
            )}
            <GuidanceList
              steps={specificSteps}
              t={t}
              startIndex={commonSteps.length + 1}
            />
          </section>
        );
      })}

      {hasLocalCustomer && (
        <section className="flex flex-col gap-4">
          <Divider />
          <Heading data-size="sm">{t(sectionHeadingKeys.localCustomer)}</Heading>
          <Alert data-color="warning">
            {t("resultLocalSecurityWarning")}
          </Alert>
          <Alert data-color="info">
            {t("resultLocalVendorRecommendation")}
          </Alert>
          <GuidanceList steps={getLocalCustomerSteps(wizardState)} t={t} />
        </section>
      )}
    </div>
  );
}
