export type TabButtonType = {
  title: string;
};

export enum TabSignUpEnum {
  Customer,
  Merchant,
}

export const buttonTabsRegister: TabButtonType[] = [
  { title: "Customer" },
  { title: "Merchant" },
];
