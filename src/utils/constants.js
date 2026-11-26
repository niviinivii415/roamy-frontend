export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN", ADMIN: "ADMIN", SALES_EXECUTIVE: "SALES_EXECUTIVE", TRAVEL_PLANNER: "TRAVEL_PLANNER",
  FINANCE: "FINANCE", SUPPORT: "SUPPORT", CONTENT_EDITOR: "CONTENT_EDITOR", CUSTOMER: "CUSTOMER",
};
export const STAFF_ROLES = Object.values(ROLES).filter((r) => r !== ROLES.CUSTOMER);
export const LEAD_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "QUOTE_SENT", "NEGOTIATION", "BOOKED", "LOST"];
export const VACATION_TYPES = ["Family", "Couple", "Friends", "Solo", "Corporate", "Educational"];
export const THEMES = ["beach", "hills", "culture", "adventure", "spiritual", "wildlife", "luxury", "shopping"];
export const TRAVELLER_TYPES = [
  { value: "family", label: "Family" }, { value: "couple", label: "Couple" }, { value: "friends", label: "Friends" },
  { value: "solo", label: "Solo" }, { value: "seniors", label: "Seniors" },
];
