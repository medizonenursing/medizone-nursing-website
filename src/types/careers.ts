/** Public careers API (`GET api/careers`) — aligned with CRM job form fields. */
export interface CareerJobItem {
  id: number;
  /** Job title * */
  title: string;
  department: string;
  /** Location * */
  location: string;
  /** Job type */
  type: string;
  /** Shift / experience note */
  experience: string;
  /** Salary (₹) */
  salary: string;
  /** Job description * (responsibilities, role) */
  description: string;
  /** Eligibility, benefits & how to apply */
  requirements?: string;
  urgent?: boolean;
  /** Post date (ISO or Y-m-d from CRM) */
  postedDate?: string;
}
