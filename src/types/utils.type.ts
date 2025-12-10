export type Size = "sm" | "md" | "lg";

export type ConditionType = "NEW" | "USED";

export type CategoryType =
  | "Baby"
  | "Child"
  | "Adult"
  | "Male"
  | "Female"
  | "Shirt"
  | "Pants"
  | "Accessory";

export const CategoryList = [
  { title: "Baby", img: require("../../assets/baby.png") },
  { title: "Child", img: require("../../assets/child.png") },
  { title: "Adult", img: require("../../assets/adult.png") },
  { title: "Male", img: require("../../assets/male.png") },
  { title: "Female", img: require("../../assets/female.png") },
  { title: "Shirt", img: require("../../assets/shirt.png") },
  { title: "Pants", img: require("../../assets/pants.png") },
  { title: "Accessories", img: require("../../assets/accsesories.png") },
];
