export interface DivisionData {
  name: string;
  districts: string[];
}

export const DIVISIONS: DivisionData[] = [
  {
    name: "Dhaka",
    districts: ["Dhaka", "Gazipur", "Narayanganj", "Tangail", "Narsingdi", "Manikganj", "Munshiganj"],
  },
  {
    name: "Chattogram",
    districts: ["Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Noakhali", "Rangamati", "Bandarban"],
  },
  {
    name: "Rajshahi",
    districts: ["Rajshahi", "Bogura", "Pabna", "Sirajganj", "Natore", "Naogaon", "Chapainawabganj"],
  },
  {
    name: "Khulna",
    districts: ["Khulna", "Jashore", "Satkhira", "Bagerhat", "Kushtia", "Jhenaidah"],
  },
  {
    name: "Sylhet",
    districts: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  },
  {
    name: "Barishal",
    districts: ["Barishal", "Patuakhali", "Bhola", "Pirojpur", "Barguna", "Jhalokati"],
  },
  {
    name: "Rangpur",
    districts: ["Rangpur", "Dinajpur", "Kurigram", "Gaibandha", "Nilphamari", "Thakurgaon"],
  },
  {
    name: "Mymensingh",
    districts: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
  },
];

export function getDistrictsForDivision(divisionName: string): string[] {
  return DIVISIONS.find((d) => d.name === divisionName)?.districts ?? [];
}
