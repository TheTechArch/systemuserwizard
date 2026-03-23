export interface WizardState {
  reportingFor: ReportingFor[];
  usagePurposes: UsagePurpose[];
  customerRelations: CustomerRelation[];
}

export type CustomerRelation =
  | "accountant"
  | "auditor"
  | "businessManager"
  | "samePackages"
  | "differentPackages";

export type ReportingFor =
  | "ownOrg"
  | "subsidiaries"
  | "cloudCustomer"
  | "localCustomer"
  | "customerOfCustomer";

export type UsagePurpose =
  | "knownServices"
  | "checkInboxGeneral";
