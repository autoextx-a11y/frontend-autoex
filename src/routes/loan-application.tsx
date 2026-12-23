// import { useEffect, useMemo, useState, type FormEvent, useRef } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { useSuspenseQuery } from "@tanstack/react-query";
// import { ChevronDown, ChevronUp, PlusCircle, X, Search } from "lucide-react";
// import { PageTitle } from "@/components/common/PageTitle";
// import { inventoryQuery } from "@/lib/inventory.functions";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// export const Route = createFileRoute("/loan-application")({
//   validateSearch: (search: Record<string, unknown>) => ({
//     vehicleId: typeof search["vehicleId"] === "string" ? search["vehicleId"] : undefined,
//   }),
//   component: LoanApplicationPage,
// });
// const inputClass =
//   "mt-1 w-full rounded-sm border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 outline-none transition focus:border-[#f15a22] focus:ring-1 focus:ring-[#f15a22]";
// const readonlyClass =
//   "mt-1 w-full rounded-sm border border-gray-200 bg-gray-100 px-3 py-3 text-sm text-gray-700 outline-none";
// const labelClass = "block text-sm text-gray-700";
// const sectionHeadingClass = "mb-5 mt-10 text-2xl font-bold text-[#333333]";
// const US_STATES = [
//   ["AL", "Alabama"],
//   ["AK", "Alaska"],
//   ["AZ", "Arizona"],
//   ["AR", "Arkansas"],
//   ["CA", "California"],
//   ["CO", "Colorado"],
//   ["CT", "Connecticut"],
//   ["DE", "Delaware"],
//   ["DC", "District of Columbia"],
//   ["FL", "Florida"],
//   ["GA", "Georgia"],
//   ["HI", "Hawaii"],
//   ["ID", "Idaho"],
//   ["IL", "Illinois"],
//   ["IN", "Indiana"],
//   ["IA", "Iowa"],
//   ["KS", "Kansas"],
//   ["KY", "Kentucky"],
//   ["LA", "Louisiana"],
//   ["ME", "Maine"],
//   ["MD", "Maryland"],
//   ["MA", "Massachusetts"],
//   ["MI", "Michigan"],
//   ["MN", "Minnesota"],
//   ["MS", "Mississippi"],
//   ["MO", "Missouri"],
//   ["MT", "Montana"],
//   ["NE", "Nebraska"],
//   ["NV", "Nevada"],
//   ["NH", "New Hampshire"],
//   ["NJ", "New Jersey"],
//   ["NM", "New Mexico"],
//   ["NY", "New York"],
//   ["NC", "North Carolina"],
//   ["ND", "North Dakota"],
//   ["OH", "Ohio"],
//   ["OK", "Oklahoma"],
//   ["OR", "Oregon"],
//   ["PA", "Pennsylvania"],
//   ["RI", "Rhode Island"],
//   ["SC", "South Carolina"],
//   ["SD", "South Dakota"],
//   ["TN", "Tennessee"],
//   ["TX", "Texas"],
//   ["UT", "Utah"],
//   ["VT", "Vermont"],
//   ["VA", "Virginia"],
//   ["WA", "Washington"],
//   ["WV", "West Virginia"],
//   ["WI", "Wisconsin"],
//   ["WY", "Wyoming"],
// ] as const;
// // Values are the exact enum strings documented by DealerCenter's Prospect API.
// const EMPLOYMENT_STATUSES: readonly Option[] = [
//   { value: "EmployedFullTime", label: "Employed Full Time" },
//   { value: "EmployedPartTime", label: "Employed Part Time" },
//   { value: "TemporarySeasonal", label: "Temporary / Seasonal" },
//   { value: "ActiveMilitary", label: "Active Military" },
//   { value: "SSIRetired", label: "SSI / Retired" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "Unemployed", label: "Unemployed" },
//   { value: "Other", label: "Other" },
// ];
// const INCOME_TYPES: readonly Option[] = [
//   { value: "W2", label: "W-2" },
//   { value: "FixedIncome", label: "Fixed Income" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "CashIncome", label: "Cash Income" },
//   { value: "TurboPass", label: "TurboPass" },
//   { value: "Military", label: "Military" },
//   { value: "SelfEmployedBusiness", label: "Self-Employed Business" },
// ];
// type Option = { value: string; label: string };
// /** Convert dotted HTML field names (for example primary.first_name) into nested JSON. */
// function formDataToNestedObject(formData: FormData): Record<string, unknown> {
//   const root: Record<string, unknown> = {};
//   for (const [key, rawValue] of formData.entries()) {
//     if (typeof rawValue !== "string") continue;
//     const parts = key.split(".").filter(Boolean);
//     if (parts.length === 0) continue;
//     let current = root;
//     for (let index = 0; index < parts.length - 1; index += 1) {
//       const part = parts[index]!;
//       const existing = current[part];
//       if (typeof existing !== "object" || existing === null || Array.isArray(existing)) {
//         current[part] = {};
//       }
//       current = current[part] as Record<string, unknown>;
//     }
//     current[parts[parts.length - 1]!] = rawValue.trim();
//   }
//   return root;
// }
// const API_BASE_URL = (
//   import.meta.env.DEV
//     ? import.meta.env.VITE_API_URL || "http://localhost:5000"
//     : "https://shakeela5.sg-host.com"
// ).replace(/\/+$/, "");
// const SUBMISSION_SESSION_KEY = "autoex.loanApplication.lastSubmission";
// // Stores only a random submission reference/status and DealerCenter prospect GUID.
// // Applicant details, SSN, DOB, and the submitted payload are never stored here.
// function saveSubmissionSession(value: {
//   submissionId: string;
//   status: string;
//   prospectId?: string;
// }) {
//   try {
//     sessionStorage.setItem(SUBMISSION_SESSION_KEY, JSON.stringify(value));
//   } catch {
//     // The in-component submission lock still prevents a double-click if storage is unavailable.
//   }
// }
// function clearSubmissionSession() {
//   try {
//     sessionStorage.removeItem(SUBMISSION_SESSION_KEY);
//   } catch {
//     // Ignore storage restrictions; backend idempotency remains authoritative for a reused ID.
//   }
// }
// type FieldProps = {
//   label: string;
//   name: string;
//   placeholder?: string;
//   type?: string;
//   required?: boolean;
//   value?: string;
//   readOnly?: boolean;
//   maxLength?: number;
//   min?: number;
//   step?: number;
//   inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
//   autoComplete?: string;
// };
// function SectionTitle({ children }: { children: string }) {
//   return <h2 className={sectionHeadingClass}>{children}</h2>;
// }
// function Field({
//   label,
//   name,
//   placeholder,
//   type = "text",
//   required = false,
//   value,
//   readOnly = false,
//   maxLength,
//   min,
//   step,
//   inputMode,
//   autoComplete,
// }: FieldProps) {
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <input
//         className={readOnly ? readonlyClass : inputClass}
//         name={name}
//         type={type}
//         placeholder={placeholder ?? label}
//         required={required}
//         value={value}
//         readOnly={readOnly}
//         maxLength={maxLength}
//         min={min}
//         step={step}
//         inputMode={inputMode}
//         autoComplete={autoComplete}
//       />
//     </label>
//   );
// }
// function SelectField({
//   label,
//   name,
//   options,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   options: string[] | readonly Option[];
//   required?: boolean;
// }) {
//   const normalizedOptions: Option[] = options.map((option) =>
//     typeof option === "string" ? { value: option, label: option } : option,
//   );
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <select className={inputClass} name={name} required={required} defaultValue="">
//         <option value="" disabled>
//           Select {label}
//         </option>
//         {normalizedOptions.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </label>
//   );
// }
// function TextAreaField({
//   label,
//   name,
//   rows = 3,
//   placeholder,
// }: {
//   label: string;
//   name: string;
//   rows?: number;
//   placeholder?: string;
// }) {
//   return (
//     <label className={labelClass}>
//       {label}
//       <textarea className={inputClass} name={name} rows={rows} placeholder={placeholder ?? label} />
//     </label>
//   );
// }
// function StateField({
//   label,
//   name,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   required?: boolean;
// }) {
//   const options: Option[] = US_STATES.map(([value, stateName]) => ({ value, label: stateName }));
//   return <SelectField label={label} name={name} options={options} required={required} />;
// }
// function AddressFields({
//   prefix,
//   title,
//   requiredAddress = false,
// }: {
//   prefix: string;
//   title: string;
//   requiredAddress?: boolean;
// }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Number" name={`${prefix}.street_no`} required={requiredAddress} />
//         <Field label="Street Name" name={`${prefix}.street_name`} required={requiredAddress} />
//         <Field label="Apartment / Unit" name={`${prefix}.apt_no`} />
//         <Field label="City" name={`${prefix}.city`} required={requiredAddress} />
//         <StateField label="State" name={`${prefix}.state`} required={requiredAddress} />
//         <Field
//           label="ZIP Code"
//           name={`${prefix}.zip_code`}
//           required={requiredAddress}
//           maxLength={10}
//         />
//       </div>
//     </div>
//   );
// }
// function EmployerAddressFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Name" name={`${prefix}.street_name`} />
//         <Field label="Suite / Unit" name={`${prefix}.suite_no`} />
//         <Field label="City" name={`${prefix}.city`} />
//         <StateField label="State" name={`${prefix}.state`} />
//         <Field label="ZIP Code" name={`${prefix}.zip_code`} maxLength={10} />
//       </div>
//     </div>
//   );
// }
// function EmploymentFields({
//   prefix,
//   title,
//   includeAddress = false,
//   includeStatus = true,
//   includeWorkPhone = true,
//   includeIncomeType = false,
//   useIncomeFrequency = false,
//   incomeLabel = "Monthly Gross Income",
// }: {
//   prefix: string;
//   title: string;
//   includeAddress?: boolean;
//   includeStatus?: boolean;
//   includeWorkPhone?: boolean;
//   includeIncomeType?: boolean;
//   useIncomeFrequency?: boolean;
//   incomeLabel?: string;
// }) {
//   return (
//     <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-lg font-bold text-gray-800">{title}</h3>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {includeStatus && (
//           <SelectField
//             label="Employment Status"
//             name={`${prefix}.employment_status`}
//             options={EMPLOYMENT_STATUSES}
//           />
//         )}
//         <Field label="Employer Name" name={`${prefix}.employed_by`} maxLength={50} />
//         {includeIncomeType && (
//           <SelectField label="Income Type" name={`${prefix}.income_type`} options={INCOME_TYPES} />
//         )}
//         {includeWorkPhone && (
//           <Field
//             label="Work Phone"
//             name={`${prefix}.work_phone`}
//             type="tel"
//             inputMode="tel"
//             maxLength={50}
//           />
//         )}
//         <Field
//           label="Years Employed"
//           name={`${prefix}.years_employed`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months Employed"
//           name={`${prefix}.months_employed`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <Field label="Job Title" name={`${prefix}.job_title`} maxLength={50} />
//         {useIncomeFrequency ? (
//           <>
//             <Field
//               label="Gross Income Amount"
//               name={`${prefix}.gross_income_amount`}
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//             <SelectField
//               label="Income Interval"
//               name={`${prefix}.income_interval`}
//               options={["Weekly", "Biweekly", "Monthly", "Yearly"]}
//             />
//           </>
//         ) : (
//           <Field
//             label={incomeLabel}
//             name={`${prefix}.monthly_gross`}
//             type="number"
//             min={0}
//             step={1}
//             inputMode="numeric"
//           />
//         )}
//         <Field label="Supervisor Name" name={`${prefix}.supervisor_name`} maxLength={50} />
//         <Field
//           label="Supervisor Phone"
//           name={`${prefix}.supervisor_phone`}
//           type="tel"
//           inputMode="tel"
//           maxLength={10}
//         />
//       </div>
//       {includeAddress && (
//         <EmployerAddressFields prefix={`${prefix}.emp_address`} title="Employer Address" />
//       )}
//     </div>
//   );
// }
// function CoApplicantFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <section className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-xl font-bold text-gray-800">{title}</h3>
//       <p className="mb-4 text-sm text-gray-500">
//         Complete this section when another person is applying jointly. Leave it empty when there is
//         no co-applicant.
//       </p>
//       <h4 className="mb-3 font-semibold text-gray-800">Contact Information</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="First Name" name={`${prefix}.first_name`} maxLength={50} />
//         <Field label="Middle Name" name={`${prefix}.middle_name`} maxLength={50} />
//         <Field label="Last Name" name={`${prefix}.last_name`} maxLength={50} />
//         <Field
//           label="Social Security Number"
//           name={`${prefix}.ssn`}
//           inputMode="numeric"
//           maxLength={11}
//           autoComplete="off"
//         />
//         <Field label="Date of Birth" name={`${prefix}.dob`} type="date" />
//         <Field
//           label="Email Address"
//           name={`${prefix}.email_address`}
//           type="email"
//           maxLength={255}
//         />
//         <Field label="Home Phone" name={`${prefix}.home_phone`} type="tel" inputMode="tel" />
//         <Field label="Mobile Phone" name={`${prefix}.mobile_phone`} type="tel" inputMode="tel" />
//         <Field label="Other Phone" name={`${prefix}.other_phone`} type="tel" inputMode="tel" />
//         <Field
//           label="Driver's License Number"
//           name={`${prefix}.drivers_license_id_number`}
//           maxLength={25}
//         />
//         <StateField label="Driver's License State" name={`${prefix}.drivers_license_state`} />
//         <Field
//           label="Driver's License Issue Date"
//           name={`${prefix}.drivers_license_issue_date`}
//           type="date"
//         />
//         <Field
//           label="Driver's License Expiration Date"
//           name={`${prefix}.drivers_license_exp_date`}
//           type="date"
//         />
//       </div>
//       <AddressFields prefix={`${prefix}.current_address`} title="Current Address" />
//       <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field
//           label="Years at Current Address"
//           name={`${prefix}.years_at_address`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months at Current Address"
//           name={`${prefix}.months_at_address`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <SelectField
//           label="Residence Ownership"
//           name={`${prefix}.residence_owned_by`}
//           options={["Rent", "Own"]}
//         />
//         <Field
//           label="Monthly Residence Cost"
//           name={`${prefix}.current_residence_monthly_cost`}
//           type="number"
//           min={0}
//           step={1}
//         />
//       </div>
//       <EmploymentFields
//         prefix={`${prefix}.current_employment_data`}
//         title="Current Employment"
//         includeIncomeType
//       />
//     </section>
//   );
// }
// function LoanApplicationPage() {
//   const { vehicleId } = Route.useSearch();
//   const { data: vehicles } = useSuspenseQuery(inventoryQuery());
//   const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
//   const [vehicleSearch, setVehicleSearch] = useState("");
//   const [selectedVehicle, setSelectedVehicle] = useState<VehicleSummary | null>(null);
//   const [showFirstCoApplicant, setShowFirstCoApplicant] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionStatus, setSubmissionStatus] = useState<
//     "idle" | "success" | "error" | "unknown"
//   >("idle");
//   const [submissionMessage, setSubmissionMessage] = useState("");
//   const [prospectId, setProspectId] = useState("");
//   const submitLock = useRef(false);
//   useEffect(() => {
//     try {
//       const saved = sessionStorage.getItem(SUBMISSION_SESSION_KEY);
//       if (!saved) return;
//       const previous = JSON.parse(saved) as { status?: string; prospectId?: string };
//       if (previous.status === "SUCCESS" && previous.prospectId) {
//         setSubmissionStatus("success");
//         setProspectId(previous.prospectId);
//         setSubmissionMessage(
//           "This application was already submitted successfully in this browser session.",
//         );
//         submitLock.current = true;
//       } else if (previous.status === "SUBMITTING" || previous.status === "UNKNOWN") {
//         setSubmissionStatus("unknown");
//         setSubmissionMessage(
//           "A previous submission may have reached Dealer Center, but its response was not confirmed. Contact AutoEx staff before submitting again.",
//         );
//         submitLock.current = true;
//       }
//     } catch {
//       clearSubmissionSession();
//     }
//   }, []);
//   useEffect(() => {
//     if (!vehicleId) return;
//     const vehicle = vehicles.find((item) => String(item.id) === String(vehicleId));
//     if (vehicle) setSelectedVehicle(vehicle);
//   }, [vehicleId, vehicles]);
//   const filteredVehicles = useMemo(() => {
//     const normalize = (value: unknown) =>
//       String(value ?? "")
//         .toLowerCase()
//         .replace(/[\s-]+/g, "");
//     const query = normalize(vehicleSearch);
//     if (!query) return vehicles;
//     return vehicles.filter((vehicle) =>
//       [vehicle.year, vehicle.make, vehicle.model, vehicle.trim, vehicle.stock, vehicle.vin].some(
//         (field) => normalize(field).includes(query),
//       ),
//     );
//   }, [vehicles, vehicleSearch]);
//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setSubmissionMessage("");
//     setProspectId("");
//     if (
//       submitLock.current ||
//       isSubmitting ||
//       submissionStatus === "success" ||
//       submissionStatus === "unknown"
//     )
//       return;
//     const form = event.currentTarget;
//     if (!form.reportValidity()) return;
//     if (!selectedVehicle) {
//       setVehicleDropdownOpen(true);
//       setSubmissionStatus("error");
//       setSubmissionMessage("Please select a vehicle before submitting.");
//       return;
//     }
//     if (!selectedVehicle.stock) {
//       setSubmissionStatus("error");
//       setSubmissionMessage(
//         "The selected vehicle is missing its stock number. Please contact AutoEx.",
//       );
//       return;
//     }
//     const formData = new FormData(form);
//     const phoneValues = [
//       formData.get("primary.home_phone"),
//       formData.get("primary.mobile_phone"),
//       formData.get("primary.other_phone"),
//     ];
//     if (!phoneValues.some((value) => typeof value === "string" && value.trim())) {
//       setSubmissionStatus("error");
//       setSubmissionMessage("Enter at least one home, mobile or other phone number.");
//       return;
//     }
//     // Never send the AutoEx database ID as Dealer Center's ac_vehicle_id.
//     // The backend reloads the selected vehicle from PostgreSQL using its VIN.
//     const payload = formDataToNestedObject(formData);
//     const submissionId = crypto.randomUUID();
//     payload["submissionId"] = submissionId;
//     submitLock.current = true;
//     saveSubmissionSession({ submissionId, status: "SUBMITTING" });
//     setIsSubmitting(true);
//     setSubmissionStatus("idle");
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/loan-application`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(payload),
//         credentials: "omit",
//       });
//       const result = (await response.json().catch(() => null)) as {
//         success?: boolean;
//         prospectId?: string;
//         submissionId?: string;
//         code?: string;
//         message?: string;
//       } | null;
//       if (!response.ok || !result?.success) {
//         const isUnknown =
//           result?.code === "SUBMISSION_UNKNOWN" || result?.code === "SUBMISSION_IN_PROGRESS";
//         setSubmissionStatus(isUnknown ? "unknown" : "error");
//         if (isUnknown) {
//           saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         } else {
//           clearSubmissionSession();
//           submitLock.current = false;
//         }
//         setSubmissionMessage(
//           result?.message ||
//             (isUnknown
//               ? "Dealer Center's response could not be confirmed. Do not submit again until AutoEx staff verifies the application status."
//               : "The application could not be submitted. Check the information and try again."),
//         );
//         return;
//       }
//       if (!result.prospectId) {
//         setSubmissionStatus("unknown");
//         saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         setSubmissionMessage(
//           "Dealer Center responded, but AutoEx could not verify the prospect ID. Do not submit again until the application is checked.",
//         );
//         return;
//       }
//       setProspectId(result.prospectId);
//       saveSubmissionSession({ submissionId, status: "SUCCESS", prospectId: result.prospectId });
//       setSubmissionStatus("success");
//       setSubmissionMessage("Your application was successfully submitted to Dealer Center.");
//     } catch {
//       // A browser/network failure does not prove that the upstream POST failed.
//       // Prevent an immediate duplicate submission until the backend status is checked.
//       setSubmissionStatus("unknown");
//       saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//       setSubmissionMessage(
//         "We could not confirm the submission response. Do not submit again yet. Please contact AutoEx so the Dealer Center prospect can be checked first.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   }
//   return (
//     <>
//       <PageTitle title="Auto Loan Financing in Irving, TX" />
//       <main className="container-site mx-auto max-w-6xl px-4 py-10 sm:py-14">
//         <form onSubmit={handleSubmit}>
//           {/* VEHICLE: Dealer Center selected_from_inventory fields */}
//           <SectionTitle>Vehicle Information</SectionTitle>
//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => setVehicleDropdownOpen((open) => !open)}
//               className="flex w-full items-center justify-between border border-gray-200 bg-white px-4 py-4 text-left text-sm text-gray-700 transition hover:border-[#f15a22]"
//               aria-expanded={vehicleDropdownOpen}
//             >
//               <span>
//                 {selectedVehicle
//                   ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
//                   : "Select a Vehicle to Finance"}
//               </span>
//               {vehicleDropdownOpen ? (
//                 <ChevronUp className="size-4" />
//               ) : (
//                 <ChevronDown className="size-4" />
//               )}
//             </button>
//             {vehicleDropdownOpen && (
//               <div className="absolute z-30 mt-1 max-h-[420px] w-full overflow-hidden border border-gray-200 bg-white shadow-xl">
//                 <div className="sticky top-0 border-b bg-white p-3">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="search"
//                       value={vehicleSearch}
//                       onChange={(event) => setVehicleSearch(event.target.value)}
//                       placeholder="Search by make, model, trim, stock or VIN..."
//                       className="w-full border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#f15a22]"
//                     />
//                   </div>
//                 </div>
//                 <div className="max-h-[340px] overflow-y-auto">
//                   {filteredVehicles.length === 0 ? (
//                     <p className="p-5 text-center text-sm text-gray-500">No vehicles found.</p>
//                   ) : (
//                     filteredVehicles.map((vehicle) => (
//                       <button
//                         type="button"
//                         key={vehicle.id}
//                         onClick={() => {
//                           setSelectedVehicle(vehicle);
//                           setVehicleDropdownOpen(false);
//                           setVehicleSearch("");
//                         }}
//                         className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-orange-50"
//                       >
//                         <img
//                           src={vehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                           alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
//                           className="size-16 shrink-0 rounded-sm border border-gray-200 object-cover"
//                         />
//                         <span className="min-w-0 flex-1">
//                           <span className="block text-sm font-bold text-gray-800">
//                             {vehicle.year} {vehicle.make} {vehicle.model}
//                           </span>
//                           <span className="block text-xs text-gray-500">
//                             {vehicle.trim || vehicle.bodyType || "Vehicle"}
//                           </span>
//                           <span className="mt-1 block text-xs text-gray-600">
//                             <strong className="text-[#f15a22]">
//                               {vehicle.price != null
//                                 ? vehicle.price.toLocaleString("en-US", {
//                                     style: "currency",
//                                     currency: "USD",
//                                     maximumFractionDigits: 0,
//                                   })
//                                 : "Price unavailable"}
//                             </strong>
//                             {vehicle.mileage != null
//                               ? `  /  ${vehicle.mileage.toLocaleString("en-US")} miles`
//                               : ""}
//                           </span>
//                         </span>
//                       </button>
//                     ))
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//           {selectedVehicle && (
//             <div className="mt-4 flex items-center gap-4 border border-gray-200 p-4">
//               <img
//                 src={selectedVehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                 alt={`${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`}
//                 className="size-20 shrink-0 rounded-sm object-cover"
//               />
//               <div className="min-w-0 flex-1">
//                 <p className="font-bold text-gray-800">
//                   {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {selectedVehicle.trim || selectedVehicle.bodyType || ""}
//                 </p>
//                 <p className="mt-1 text-sm">
//                   <strong className="text-[#f15a22]">
//                     {selectedVehicle.price != null
//                       ? selectedVehicle.price.toLocaleString("en-US", {
//                           style: "currency",
//                           currency: "USD",
//                           maximumFractionDigits: 0,
//                         })
//                       : "Price unavailable"}
//                   </strong>
//                   {selectedVehicle.mileage != null
//                     ? `  /  ${selectedVehicle.mileage.toLocaleString("en-US")} miles`
//                     : ""}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setSelectedVehicle(null)}
//                 aria-label="Remove selected vehicle"
//                 className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600"
//               >
//                 <X className="size-4" />
//               </button>
//             </div>
//           )}
//           {/* Do not send AutoEx's local vehicle ID as Dealer Center ac_vehicle_id. */}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.stock_number"
//               value={selectedVehicle.stock || ""}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model_year"
//               value={String(selectedVehicle.year)}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.manufacturer"
//               value={selectedVehicle.make}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model"
//               value={selectedVehicle.model}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.style"
//               value={selectedVehicle.trim || selectedVehicle.bodyType || ""}
//             />
//           )}
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field label="VIN" name="vehicle.vin" value={selectedVehicle?.vin ?? ""} readOnly />
//             <Field
//               label="Year"
//               name="vehicle.year_display"
//               value={selectedVehicle ? String(selectedVehicle.year) : ""}
//               readOnly
//             />
//             <Field
//               label="Make"
//               name="vehicle.make_display"
//               value={selectedVehicle?.make ?? ""}
//               readOnly
//             />
//             <Field
//               label="Model"
//               name="vehicle.model_display"
//               value={selectedVehicle?.model ?? ""}
//               readOnly
//             />
//             <Field
//               label="Vehicle Price"
//               name="vehicle.price_display"
//               value={
//                 selectedVehicle?.price != null
//                   ? selectedVehicle.price.toLocaleString("en-US", {
//                       style: "currency",
//                       currency: "USD",
//                       maximumFractionDigits: 0,
//                     })
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Mileage"
//               name="vehicle.mileage_display"
//               value={
//                 selectedVehicle?.mileage != null
//                   ? selectedVehicle.mileage.toLocaleString("en-US")
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Down Payment"
//               name="vehicle.down_payment_amount"
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//           </div>
//           <div className="mt-4">
//             <TextAreaField
//               label="Vehicle Interested In / Additional Vehicle Notes"
//               name="vehicle.vehicle_interested_in"
//             />
//           </div>
//           <p className="mt-2 text-xs text-gray-500">
//             Vehicle price, mileage and VIN are shown for reference. Dealer Center's documented
//             selected-inventory XML fields are stock number, model year, manufacturer, model, style
//             and its own ac_vehicle_id if required.
//           </p>
//           {/* Dealer Center's documented XML has one trade_in_description and one trade_in_payoff. */}
//           <SectionTitle>Trade-In Information</SectionTitle>
//           <div className="mt-4 border border-gray-200 p-4 sm:p-5">
//             <h3 className="mb-3 text-lg font-bold text-gray-800">Trade-In Vehicle (Optional)</h3>
//             <TextAreaField
//               label="Trade-In Description"
//               name="vehicle.trade_in_description"
//               rows={3}
//               placeholder="Example: 2018 Honda Accord EX, 85,000 miles"
//             />
//             <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <Field
//                 label="Outstanding Trade-In Payoff"
//                 name="vehicle.trade_in_payoff"
//                 type="number"
//                 min={0}
//                 step={1}
//               />
//             </div>
//           </div>
//           {/* PRIMARY APPLICANT */}
//           <SectionTitle>Primary Applicant Information</SectionTitle>
//           <h3 className="mb-5 text-xl font-bold text-[#333333]">Contact Information</h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="First Name"
//               name="primary.first_name"
//               required
//               maxLength={50}
//               autoComplete="given-name"
//             />
//             <Field
//               label="Middle Name"
//               name="primary.middle_name"
//               maxLength={50}
//               autoComplete="additional-name"
//             />
//             <Field
//               label="Last Name"
//               name="primary.last_name"
//               required
//               maxLength={50}
//               autoComplete="family-name"
//             />
//             <Field
//               label="Social Security Number"
//               name="primary.ssn"
//               inputMode="numeric"
//               maxLength={11}
//               autoComplete="off"
//             />
//             <Field label="Date of Birth" name="primary.dob" type="date" required />
//             <Field
//               label="Email Address"
//               name="primary.email_address"
//               type="email"
//               required
//               maxLength={255}
//               autoComplete="email"
//             />
//             <Field
//               label="Home Phone"
//               name="primary.home_phone"
//               type="tel"
//               inputMode="tel"
//               autoComplete="tel"
//             />
//             <Field label="Mobile Phone" name="primary.mobile_phone" type="tel" inputMode="tel" />
//             <Field label="Other Phone" name="primary.other_phone" type="tel" inputMode="tel" />
//             <Field
//               label="Driver's License Number"
//               name="primary.drivers_license_id_number"
//               maxLength={25}
//             />
//             <StateField label="Driver's License State" name="primary.drivers_license_state" />
//             <Field
//               label="Driver's License Issue Date"
//               name="primary.drivers_license_issue_date"
//               type="date"
//             />
//             <Field
//               label="Driver's License Expiration Date"
//               name="primary.drivers_license_exp_date"
//               type="date"
//             />
//           </div>
//           <SectionTitle>Residence Information</SectionTitle>
//           <AddressFields prefix="primary.current_address" title="Current Address" requiredAddress />
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Years at Current Address"
//               name="primary.years_at_address"
//               type="number"
//               min={0}
//               step={1}
//               required
//             />
//             <Field
//               label="Months at Current Address"
//               name="primary.months_at_address"
//               type="number"
//               min={0}
//               max={11}
//               step={1}
//               required
//             />
//             <SelectField
//               label="Residence Ownership"
//               name="primary.residence_owned_by"
//               options={["Rent", "Own"]}
//               required
//             />
//             <Field
//               label="Landlord / Mortgage Company"
//               name="primary.landlord_mortgage_co_name"
//               maxLength={50}
//             />
//             <Field
//               label="Landlord Phone"
//               name="primary.landlord_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field
//               label="Current Monthly Residence Cost"
//               name="primary.current_residence_monthly_cost"
//               type="number"
//               min={0}
//               step={1}
//             />
//           </div>
//           <AddressFields prefix="primary.previous_address" title="Previous Address" />
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Years at Previous Address"
//               name="primary.years_at_prev_address"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field
//               label="Months at Previous Address"
//               name="primary.months_at_prev_address"
//               type="number"
//               min={0}
//               max={11}
//               step={1}
//             />
//           </div>
//           {/* CURRENT EMPLOYMENT */}
//           <SectionTitle>Employment Information</SectionTitle>
//           <EmploymentFields
//             prefix="primary.current_employment_data"
//             title="Current Employment"
//             includeAddress
//             includeIncomeType
//             useIncomeFrequency
//           />
//           <EmploymentFields
//             prefix="primary.previous_employment_data"
//             title="Previous Employment"
//             includeAddress
//             includeStatus={false}
//             includeWorkPhone={false}
//             incomeLabel="Previous Monthly Gross Income"
//           />
//           {/* OTHER INCOME / BANK / REFERENCE */}
//           <SectionTitle>Additional Financial Information</SectionTitle>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Other Income Amount"
//               name="primary.other_income_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="Other Income Source" name="primary.other_income_source" maxLength={50} />
//             <Field
//               label="Other Income Phone"
//               name="primary.other_income_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field label="Checking Bank Name" name="primary.checking_bank_name" maxLength={50} />
//             <Field label="Savings Bank Name" name="primary.savings_bank_name" maxLength={50} />
//             <Field
//               label="Direct Deposit Bank Name"
//               name="primary.direct_deposit_bank_name"
//               maxLength={50}
//             />
//           </div>
//           <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//             <h3 className="mb-4 text-lg font-bold text-gray-800">Nearest Living Relative</h3>
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <Field
//                 label="Relative's Name"
//                 name="primary.nearest_living_relative_name"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's Phone"
//                 name="primary.nearest_living_relative_phone"
//                 type="tel"
//                 inputMode="tel"
//               />
//               <Field
//                 label="Relative's Address"
//                 name="primary.nearest_living_relative_address"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's City"
//                 name="primary.nearest_living_relative_city"
//                 maxLength={50}
//               />
//               <StateField label="Relative's State" name="primary.nearest_living_relative_state" />
//               <Field
//                 label="Relative's ZIP Code"
//                 name="primary.nearest_living_relative_zip"
//                 maxLength={10}
//               />
//             </div>
//           </div>
//           {/* DealerCenter Prospect API v2 documents one first_coapplicant_data section. */}
//           <SectionTitle>Co-Applicant</SectionTitle>
//           <div className="flex flex-wrap gap-3">
//             <button
//               type="button"
//               onClick={() => setShowFirstCoApplicant((visible) => !visible)}
//               className="inline-flex items-center gap-2 rounded-sm bg-[#f15a22] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18]"
//             >
//               <PlusCircle className="size-4" />
//               {showFirstCoApplicant ? "Remove Co-Applicant" : "Add Co-Applicant"}
//             </button>
//           </div>
//           {showFirstCoApplicant && (
//             <CoApplicantFields prefix="first_coapplicant" title="Co-Applicant Information" />
//           )}
//           {/* PDF-documented general application comments. */}
//           <SectionTitle>Additional Comments</SectionTitle>
//           <TextAreaField label="Comments" name="comments" rows={4} />
//           {/* AutoEx-only preferences: retained in the form but not mapped to undocumented DealerCenter XML tags. */}
//           <SectionTitle>Additional Financing Preferences</SectionTitle>
//           {/* <p className="mb-4 text-sm text-gray-500">
//             These are retained as AutoEx form information. They are not mapped to Dealer Center XML
//             because the supplied API document does not define corresponding fields.
//           </p> */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <Field
//               label="Desired Loan Amount"
//               name="autoex_preferences.desired_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <SelectField
//               label="Desired Loan Term"
//               name="autoex_preferences.loan_term"
//               options={[
//                 "24 Months",
//                 "36 Months",
//                 "48 Months",
//                 "60 Months",
//                 "72 Months",
//                 "84 Months",
//               ]}
//             />
//             <Field
//               label="Desired Monthly Payment"
//               name="autoex_preferences.desired_monthly_payment"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="License County (AutoEx only)" name="autoex_preferences.license_county" />
//           </div>
//           <div className="mt-5">
//             <span className={labelClass}>Are you the primary driver for the selected vehicle?</span>
//             <div className="mt-3 flex gap-5 text-sm text-gray-700">
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="Yes" /> Yes
//               </label>
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="No" /> No
//               </label>
//             </div>
//           </div>
//           {/* CONSENT */}
//           <SectionTitle>Authorization and Consent</SectionTitle>
//           <div className="space-y-4 text-xs leading-6 text-gray-600">
//             <p>
//               I agree that by submitting this application, I authorize this dealership, as well as
//               any potential financing source this dealership presents this application to, to obtain
//               my credit report from any credit reporting agency used to complete an investigation of
//               my credit.
//             </p>
//             <p>
//               By submitting this application, I certify that all information herein is true and
//               complete. I agree I am providing this information to the dealer identified in this
//               application and acknowledge that my information may be shared pursuant to the dealer's
//               privacy policy. I hereby authorize this dealer, and any financial institution engaged
//               as a service provider by this dealer, to retain this application and to check and
//               verify my credit, employment and salary history. By submitting this application, I
//               authorize this dealer and/or financial institutions, as they consider necessary and
//               appropriate, to obtain consumer credit reports on me periodically and to gather
//               employment history in order to determine financing eligibility.
//             </p>
//           </div>
//           <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
//             <input type="checkbox" name="consent.agree_terms" value="true" required />I accept these
//             terms.
//           </label>
//           {submissionMessage && (
//             <div
//               role={submissionStatus === "error" ? "alert" : "status"}
//               aria-live="polite"
//               className={`mt-5 border p-4 text-sm ${
//                 submissionStatus === "success"
//                   ? "border-green-200 bg-green-50 text-green-900"
//                   : submissionStatus === "unknown"
//                     ? "border-amber-200 bg-amber-50 text-amber-900"
//                     : "border-orange-200 bg-orange-50 text-orange-900"
//               }`}
//             >
//               <p>{submissionMessage}</p>
//               {prospectId && (
//                 <p className="mt-2 break-all font-semibold">
//                   Dealer Center Prospect ID: {prospectId}
//                 </p>
//               )}
//             </div>
//           )}
//           <button
//             type="submit"
//             disabled={
//               isSubmitting || submissionStatus === "success" || submissionStatus === "unknown"
//             }
//             className="mt-6 rounded-sm bg-[#f15a22] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSubmitting
//               ? "Submitting Application..."
//               : submissionStatus === "success"
//                 ? "Application Submitted"
//                 : "Submit Application"}
//           </button>
//         </form>
//       </main>
//     </>
//   );
// }
//-------------
// import { useEffect, useMemo, useState, type FormEvent, useRef } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { useSuspenseQuery } from "@tanstack/react-query";
// import { ChevronDown, ChevronUp, PlusCircle, MinusCircle, X, Search } from "lucide-react";
// import { PageTitle } from "@/components/common/PageTitle";
// import { inventoryQuery } from "@/lib/inventory.functions";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// export const Route = createFileRoute("/loan-application")({
//   validateSearch: (search: Record<string, unknown>) => ({
//     vehicleId: typeof search["vehicleId"] === "string" ? search["vehicleId"] : undefined,
//   }),
//   component: LoanApplicationPage,
// });
// const inputClass =
//   "mt-1 w-full rounded-sm border border-gray-200 bg-white px-3 py-4 text-sm text-gray-800 outline-none transition focus:border-[#f15a22] focus:ring-1 focus:ring-[#f15a22]";
// const readonlyClass =
//   "mt-1 w-full rounded-sm border border-gray-200 bg-gray-100 px-3 py-4 text-sm text-gray-700 outline-none";
// const labelClass = "block text-sm text-gray-700";
// const sectionHeadingClass = "mb-5 mt-10 text-2xl font-bold text-[#333333]";
// const expandButtonClass =
//   "inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2";
// const US_STATES = [
//   ["AL", "Alabama"],
//   ["AK", "Alaska"],
//   ["AZ", "Arizona"],
//   ["AR", "Arkansas"],
//   ["CA", "California"],
//   ["CO", "Colorado"],
//   ["CT", "Connecticut"],
//   ["DE", "Delaware"],
//   ["DC", "District of Columbia"],
//   ["FL", "Florida"],
//   ["GA", "Georgia"],
//   ["HI", "Hawaii"],
//   ["ID", "Idaho"],
//   ["IL", "Illinois"],
//   ["IN", "Indiana"],
//   ["IA", "Iowa"],
//   ["KS", "Kansas"],
//   ["KY", "Kentucky"],
//   ["LA", "Louisiana"],
//   ["ME", "Maine"],
//   ["MD", "Maryland"],
//   ["MA", "Massachusetts"],
//   ["MI", "Michigan"],
//   ["MN", "Minnesota"],
//   ["MS", "Mississippi"],
//   ["MO", "Missouri"],
//   ["MT", "Montana"],
//   ["NE", "Nebraska"],
//   ["NV", "Nevada"],
//   ["NH", "New Hampshire"],
//   ["NJ", "New Jersey"],
//   ["NM", "New Mexico"],
//   ["NY", "New York"],
//   ["NC", "North Carolina"],
//   ["ND", "North Dakota"],
//   ["OH", "Ohio"],
//   ["OK", "Oklahoma"],
//   ["OR", "Oregon"],
//   ["PA", "Pennsylvania"],
//   ["RI", "Rhode Island"],
//   ["SC", "South Carolina"],
//   ["SD", "South Dakota"],
//   ["TN", "Tennessee"],
//   ["TX", "Texas"],
//   ["UT", "Utah"],
//   ["VT", "Vermont"],
//   ["VA", "Virginia"],
//   ["WA", "Washington"],
//   ["WV", "West Virginia"],
//   ["WI", "Wisconsin"],
//   ["WY", "Wyoming"],
// ] as const;
// // Values are the exact enum strings documented by DealerCenter's Prospect API.
// const EMPLOYMENT_STATUSES: readonly Option[] = [
//   { value: "EmployedFullTime", label: "Employed Full Time" },
//   { value: "EmployedPartTime", label: "Employed Part Time" },
//   { value: "TemporarySeasonal", label: "Temporary / Seasonal" },
//   { value: "ActiveMilitary", label: "Active Military" },
//   { value: "SSIRetired", label: "SSI / Retired" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "Unemployed", label: "Unemployed" },
//   { value: "Other", label: "Other" },
// ];
// const INCOME_TYPES: readonly Option[] = [
//   { value: "W2", label: "W-2" },
//   { value: "FixedIncome", label: "Fixed Income" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "CashIncome", label: "Cash Income" },
//   { value: "TurboPass", label: "TurboPass" },
//   { value: "Military", label: "Military" },
//   { value: "SelfEmployedBusiness", label: "Self-Employed Business" },
// ];
// type Option = { value: string; label: string };
// /** Convert dotted HTML field names (for example primary.first_name) into nested JSON. */
// function formDataToNestedObject(formData: FormData): Record<string, unknown> {
//   const root: Record<string, unknown> = {};
//   for (const [key, rawValue] of formData.entries()) {
//     if (typeof rawValue !== "string") continue;
//     const parts = key.split(".").filter(Boolean);
//     if (parts.length === 0) continue;
//     let current = root;
//     for (let index = 0; index < parts.length - 1; index += 1) {
//       const part = parts[index]!;
//       const existing = current[part];
//       if (typeof existing !== "object" || existing === null || Array.isArray(existing)) {
//         current[part] = {};
//       }
//       current = current[part] as Record<string, unknown>;
//     }
//     current[parts[parts.length - 1]!] = rawValue.trim();
//   }
//   return root;
// }
// const API_BASE_URL = (
//   import.meta.env.DEV
//     ? import.meta.env.VITE_API_URL || "http://localhost:5000"
//     : "https://shakeela5.sg-host.com"
// ).replace(/\/+$/, "");
// const SUBMISSION_SESSION_KEY = "autoex.loanApplication.lastSubmission";
// // Stores only a random submission reference/status and DealerCenter prospect GUID.
// // Applicant details, SSN, DOB, and the submitted payload are never stored here.
// function saveSubmissionSession(value: {
//   submissionId: string;
//   status: string;
//   prospectId?: string;
// }) {
//   try {
//     sessionStorage.setItem(SUBMISSION_SESSION_KEY, JSON.stringify(value));
//   } catch {
//     // The in-component submission lock still prevents a double-click if storage is unavailable.
//   }
// }
// function clearSubmissionSession() {
//   try {
//     sessionStorage.removeItem(SUBMISSION_SESSION_KEY);
//   } catch {
//     // Ignore storage restrictions; backend idempotency remains authoritative for a reused ID.
//   }
// }
// type FieldProps = {
//   label: string;
//   name: string;
//   placeholder?: string;
//   type?: string;
//   required?: boolean;
//   value?: string;
//   readOnly?: boolean;
//   maxLength?: number;
//   min?: number;
//   step?: number;
//   inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
//   autoComplete?: string;
// };
// function SectionTitle({ children }: { children: string }) {
//   return <h2 className={sectionHeadingClass}>{children}</h2>;
// }
// function ExpandSectionButton({
//   label,
//   expanded,
//   onClick,
// }: {
//   label: string;
//   expanded: boolean;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-expanded={expanded}
//       className={expandButtonClass}
//     >
//       {expanded ? <MinusCircle className="size-4" /> : <PlusCircle className="size-4" />}
//       {expanded ? `Remove ${label}` : `Add ${label}`}
//     </button>
//   );
// }
// function Field({
//   label,
//   name,
//   placeholder,
//   type = "text",
//   required = false,
//   value,
//   readOnly = false,
//   maxLength,
//   min,
//   step,
//   inputMode,
//   autoComplete,
// }: FieldProps) {
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <input
//         className={readOnly ? readonlyClass : inputClass}
//         name={name}
//         type={type}
//         placeholder={placeholder ?? label}
//         required={required}
//         value={value}
//         readOnly={readOnly}
//         maxLength={maxLength}
//         min={min}
//         step={step}
//         inputMode={inputMode}
//         autoComplete={autoComplete}
//       />
//     </label>
//   );
// }
// function SelectField({
//   label,
//   name,
//   options,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   options: string[] | readonly Option[];
//   required?: boolean;
// }) {
//   const normalizedOptions: Option[] = options.map((option) =>
//     typeof option === "string" ? { value: option, label: option } : option,
//   );
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <select className={inputClass} name={name} required={required} defaultValue="">
//         <option value="" disabled>
//           Select {label}
//         </option>
//         {normalizedOptions.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </label>
//   );
// }
// function TextAreaField({
//   label,
//   name,
//   rows = 3,
//   placeholder,
// }: {
//   label: string;
//   name: string;
//   rows?: number;
//   placeholder?: string;
// }) {
//   return (
//     <label className={labelClass}>
//       {label}
//       <textarea className={inputClass} name={name} rows={rows} placeholder={placeholder ?? label} />
//     </label>
//   );
// }
// function StateField({
//   label,
//   name,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   required?: boolean;
// }) {
//   const options: Option[] = US_STATES.map(([value, stateName]) => ({ value, label: stateName }));
//   return <SelectField label={label} name={name} options={options} required={required} />;
// }
// function AddressFields({
//   prefix,
//   title,
//   requiredAddress = false,
// }: {
//   prefix: string;
//   title: string;
//   requiredAddress?: boolean;
// }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Number" name={`${prefix}.street_no`} required={requiredAddress} />
//         <Field label="Street Name" name={`${prefix}.street_name`} required={requiredAddress} />
//         <Field label="Apartment / Unit" name={`${prefix}.apt_no`} />
//         <Field label="City" name={`${prefix}.city`} required={requiredAddress} />
//         <StateField label="State" name={`${prefix}.state`} required={requiredAddress} />
//         <Field
//           label="ZIP Code"
//           name={`${prefix}.zip_code`}
//           required={requiredAddress}
//           maxLength={10}
//         />
//       </div>
//     </div>
//   );
// }
// function EmployerAddressFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Name" name={`${prefix}.street_name`} />
//         <Field label="Suite / Unit" name={`${prefix}.suite_no`} />
//         <Field label="City" name={`${prefix}.city`} />
//         <StateField label="State" name={`${prefix}.state`} />
//         <Field label="ZIP Code" name={`${prefix}.zip_code`} maxLength={10} />
//       </div>
//     </div>
//   );
// }
// function EmploymentFields({
//   prefix,
//   title,
//   includeAddress = false,
//   includeStatus = true,
//   includeWorkPhone = true,
//   includeIncomeType = false,
//   useIncomeFrequency = false,
//   incomeLabel = "Monthly Gross Income",
// }: {
//   prefix: string;
//   title: string;
//   includeAddress?: boolean;
//   includeStatus?: boolean;
//   includeWorkPhone?: boolean;
//   includeIncomeType?: boolean;
//   useIncomeFrequency?: boolean;
//   incomeLabel?: string;
// }) {
//   return (
//     <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-lg font-bold text-gray-800">{title}</h3>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {includeStatus && (
//           <SelectField
//             label="Employment Status"
//             name={`${prefix}.employment_status`}
//             options={EMPLOYMENT_STATUSES}
//           />
//         )}
//         <Field label="Employer Name" name={`${prefix}.employed_by`} maxLength={50} />
//         {includeIncomeType && (
//           <SelectField label="Income Type" name={`${prefix}.income_type`} options={INCOME_TYPES} />
//         )}
//         {includeWorkPhone && (
//           <Field
//             label="Work Phone"
//             name={`${prefix}.work_phone`}
//             type="tel"
//             inputMode="tel"
//             maxLength={50}
//           />
//         )}
//         <Field
//           label="Years Employed"
//           name={`${prefix}.years_employed`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months Employed"
//           name={`${prefix}.months_employed`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <Field label="Job Title" name={`${prefix}.job_title`} maxLength={50} />
//         {useIncomeFrequency ? (
//           <>
//             <Field
//               label="Gross Income Amount"
//               name={`${prefix}.gross_income_amount`}
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//             <SelectField
//               label="Income Interval"
//               name={`${prefix}.income_interval`}
//               options={["Weekly", "Biweekly", "Monthly", "Yearly"]}
//             />
//           </>
//         ) : (
//           <Field
//             label={incomeLabel}
//             name={`${prefix}.monthly_gross`}
//             type="number"
//             min={0}
//             step={1}
//             inputMode="numeric"
//           />
//         )}
//         <Field label="Supervisor Name" name={`${prefix}.supervisor_name`} maxLength={50} />
//         <Field
//           label="Supervisor Phone"
//           name={`${prefix}.supervisor_phone`}
//           type="tel"
//           inputMode="tel"
//           maxLength={10}
//         />
//       </div>
//       {includeAddress && (
//         <EmployerAddressFields prefix={`${prefix}.emp_address`} title="Employer Address" />
//       )}
//     </div>
//   );
// }
// function CoApplicantFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <section className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-xl font-bold text-gray-800">{title}</h3>
//       <p className="mb-4 text-sm text-gray-500">
//         Complete this section when another person is applying jointly. Leave it empty when there is
//         no co-applicant.
//       </p>
//       <h4 className="mb-3 font-semibold text-gray-800">Contact Information</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="First Name" name={`${prefix}.first_name`} maxLength={50} />
//         <Field label="Middle Name" name={`${prefix}.middle_name`} maxLength={50} />
//         <Field label="Last Name" name={`${prefix}.last_name`} maxLength={50} />
//         <Field
//           label="Social Security Number"
//           name={`${prefix}.ssn`}
//           inputMode="numeric"
//           maxLength={11}
//           autoComplete="off"
//         />
//         <Field label="Date of Birth" name={`${prefix}.dob`} type="date" />
//         <Field
//           label="Email Address"
//           name={`${prefix}.email_address`}
//           type="email"
//           maxLength={255}
//         />
//         <Field label="Home Phone" name={`${prefix}.home_phone`} type="tel" inputMode="tel" />
//         <Field label="Mobile Phone" name={`${prefix}.mobile_phone`} type="tel" inputMode="tel" />
//         <Field label="Other Phone" name={`${prefix}.other_phone`} type="tel" inputMode="tel" />
//         <Field
//           label="Driver's License Number"
//           name={`${prefix}.drivers_license_id_number`}
//           maxLength={25}
//         />
//         <StateField label="Driver's License State" name={`${prefix}.drivers_license_state`} />
//         <Field
//           label="Driver's License Issue Date"
//           name={`${prefix}.drivers_license_issue_date`}
//           type="date"
//         />
//         <Field
//           label="Driver's License Expiration Date"
//           name={`${prefix}.drivers_license_exp_date`}
//           type="date"
//         />
//       </div>
//       <AddressFields prefix={`${prefix}.current_address`} title="Current Address" />
//       <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field
//           label="Years at Current Address"
//           name={`${prefix}.years_at_address`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months at Current Address"
//           name={`${prefix}.months_at_address`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <SelectField
//           label="Residence Ownership"
//           name={`${prefix}.residence_owned_by`}
//           options={["Rent", "Own"]}
//         />
//         <Field
//           label="Monthly Residence Cost"
//           name={`${prefix}.current_residence_monthly_cost`}
//           type="number"
//           min={0}
//           step={1}
//         />
//       </div>
//       <EmploymentFields
//         prefix={`${prefix}.current_employment_data`}
//         title="Current Employment"
//         includeIncomeType
//       />
//     </section>
//   );
// }
// function TradeInFields() {
//   return (
//     <div className="mt-4 border border-gray-200 bg-white p-4 sm:p-5">
//       <h3 className="mb-4 text-lg font-bold text-gray-800">Trade-In Vehicle (Optional)</h3>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="VIN" name="tradeIn.vin" placeholder="VIN" maxLength={17} />
//         <Field label="Year" name="tradeIn.year" placeholder="Year" type="number" min={1900} max={2100} step={1} />
//         <Field label="Make" name="tradeIn.make" placeholder="Make" />
//         <Field label="Model" name="tradeIn.model" placeholder="Model" />
//         <Field label="Mileage" name="tradeIn.mileage" placeholder="Mileage" type="number" min={0} step={1} inputMode="numeric" />
//         <Field label="Outstanding Trade-In Payoff" name="vehicle.trade_in_payoff" type="number" min={0} step={1} inputMode="numeric" />
//       </div>
//     </div>
//   );
// }

// function LoanApplicationPage() {
//   const { vehicleId } = Route.useSearch();
//   const { data: vehicles } = useSuspenseQuery(inventoryQuery());
//   const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
//   const [vehicleSearch, setVehicleSearch] = useState("");
//   const [selectedVehicle, setSelectedVehicle] = useState<VehicleSummary | null>(null);
//   const [showFirstCoApplicant, setShowFirstCoApplicant] = useState(false);
//   const [showTradeIn, setShowTradeIn] = useState(false);
//   const [showPreviousAddress, setShowPreviousAddress] = useState(false);
//   const [showPreviousEmployment, setShowPreviousEmployment] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionStatus, setSubmissionStatus] = useState<
//     "idle" | "success" | "error" | "unknown"
//   >("idle");
//   const [submissionMessage, setSubmissionMessage] = useState("");
//   const [prospectId, setProspectId] = useState("");
//   const submitLock = useRef(false);
//   useEffect(() => {
//     try {
//       const saved = sessionStorage.getItem(SUBMISSION_SESSION_KEY);
//       if (!saved) return;
//       const previous = JSON.parse(saved) as { status?: string; prospectId?: string };
//       if (previous.status === "SUCCESS" && previous.prospectId) {
//         setSubmissionStatus("success");
//         setProspectId(previous.prospectId);
//         setSubmissionMessage(
//           "This application was already submitted successfully in this browser session.",
//         );
//         submitLock.current = true;
//       } else if (previous.status === "SUBMITTING" || previous.status === "UNKNOWN") {
//         setSubmissionStatus("unknown");
//         setSubmissionMessage(
//           "A previous submission may have reached Dealer Center, but its response was not confirmed. Contact AutoEx staff before submitting again.",
//         );
//         submitLock.current = true;
//       }
//     } catch {
//       clearSubmissionSession();
//     }
//   }, []);
//   useEffect(() => {
//     if (!vehicleId) return;
//     const vehicle = vehicles.find((item) => String(item.id) === String(vehicleId));
//     if (vehicle) setSelectedVehicle(vehicle);
//   }, [vehicleId, vehicles]);
//   const filteredVehicles = useMemo(() => {
//     const normalize = (value: unknown) =>
//       String(value ?? "")
//         .toLowerCase()
//         .replace(/[\s-]+/g, "");
//     const query = normalize(vehicleSearch);
//     if (!query) return vehicles;
//     return vehicles.filter((vehicle) =>
//       [vehicle.year, vehicle.make, vehicle.model, vehicle.trim, vehicle.stock, vehicle.vin].some(
//         (field) => normalize(field).includes(query),
//       ),
//     );
//   }, [vehicles, vehicleSearch]);
//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setSubmissionMessage("");
//     setProspectId("");
//     if (
//       submitLock.current ||
//       isSubmitting ||
//       submissionStatus === "success" ||
//       submissionStatus === "unknown"
//     )
//       return;
//     const form = event.currentTarget;
//     if (!form.reportValidity()) return;
//     if (!selectedVehicle) {
//       setVehicleDropdownOpen(true);
//       setSubmissionStatus("error");
//       setSubmissionMessage("Please select a vehicle before submitting.");
//       return;
//     }
//     if (!selectedVehicle.stock) {
//       setSubmissionStatus("error");
//       setSubmissionMessage(
//         "The selected vehicle is missing its stock number. Please contact AutoEx.",
//       );
//       return;
//     }
//     const formData = new FormData(form);
//     const phoneValues = [
//       formData.get("primary.home_phone"),
//       formData.get("primary.mobile_phone"),
//       formData.get("primary.other_phone"),
//     ];
//     if (!phoneValues.some((value) => typeof value === "string" && value.trim())) {
//       setSubmissionStatus("error");
//       setSubmissionMessage("Enter at least one home, mobile or other phone number.");
//       return;
//     }
//     // Never send the AutoEx database ID as Dealer Center's ac_vehicle_id.
//     // The backend reloads the selected vehicle from PostgreSQL using its VIN.
//     const payload = formDataToNestedObject(formData);
//     // Keep the documented DealerCenter payload shape: the UI's structured trade-in
//     // fields are combined into the single vehicle.trade_in_description field.
//     const tradeIn = payload["tradeIn"] as Record<string, unknown> | undefined;
//     if (tradeIn) {
//       const tradeInParts = [
//         tradeIn["year"],
//         tradeIn["make"],
//         tradeIn["model"],
//         tradeIn["vin"] ? `VIN: ${String(tradeIn["vin"])}` : "",
//         tradeIn["mileage"] !== undefined && tradeIn["mileage"] !== ""
//           ? `${String(tradeIn["mileage"])} miles`
//           : "",
//       ].map((value) => String(value ?? "").trim()).filter(Boolean);
//       const vehiclePayload = payload["vehicle"] as Record<string, unknown>;
//       vehiclePayload["trade_in_description"] = tradeInParts.join(" ");
//       delete payload["tradeIn"];
//     }
//     const submissionId = crypto.randomUUID();
//     payload["submissionId"] = submissionId;
//     submitLock.current = true;
//     saveSubmissionSession({ submissionId, status: "SUBMITTING" });
//     setIsSubmitting(true);
//     setSubmissionStatus("idle");
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/loan-application`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(payload),
//         credentials: "omit",
//       });
//       const result = (await response.json().catch(() => null)) as {
//         success?: boolean;
//         prospectId?: string;
//         submissionId?: string;
//         code?: string;
//         message?: string;
//       } | null;
//       if (!response.ok || !result?.success) {
//         const isUnknown =
//           result?.code === "SUBMISSION_UNKNOWN" || result?.code === "SUBMISSION_IN_PROGRESS";
//         setSubmissionStatus(isUnknown ? "unknown" : "error");
//         if (isUnknown) {
//           saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         } else {
//           clearSubmissionSession();
//           submitLock.current = false;
//         }
//         setSubmissionMessage(
//           result?.message ||
//             (isUnknown
//               ? "Dealer Center's response could not be confirmed. Do not submit again until AutoEx staff verifies the application status."
//               : "The application could not be submitted. Check the information and try again."),
//         );
//         return;
//       }
//       if (!result.prospectId) {
//         setSubmissionStatus("unknown");
//         saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         setSubmissionMessage(
//           "Dealer Center responded, but AutoEx could not verify the prospect ID. Do not submit again until the application is checked.",
//         );
//         return;
//       }
//       setProspectId(result.prospectId);
//       saveSubmissionSession({ submissionId, status: "SUCCESS", prospectId: result.prospectId });
//       setSubmissionStatus("success");
//       setSubmissionMessage("Your application was successfully submitted to Dealer Center.");
//     } catch {
//       // A browser/network failure does not prove that the upstream POST failed.
//       // Prevent an immediate duplicate submission until the backend status is checked.
//       setSubmissionStatus("unknown");
//       saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//       setSubmissionMessage(
//         "We could not confirm the submission response. Do not submit again yet. Please contact AutoEx so the Dealer Center prospect can be checked first.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   }
//   return (
//     <>
//       <PageTitle title="Auto Loan Financing in Irving, TX" />
//       <main className="container-site mx-auto max-w-6xl px-4 py-10 sm:py-14">
//         <form onSubmit={handleSubmit}>
//           {/* VEHICLE: Dealer Center selected_from_inventory fields */}
//           <SectionTitle>Vehicle Information</SectionTitle>
//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => setVehicleDropdownOpen((open) => !open)}
//               className="flex w-full items-center justify-between border border-gray-200 bg-white px-4 py-4 text-left text-sm text-gray-700 transition hover:border-[#f15a22]"
//               aria-expanded={vehicleDropdownOpen}
//             >
//               <span>
//                 {selectedVehicle
//                   ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
//                   : "Select a Vehicle to Finance"}
//               </span>
//               {vehicleDropdownOpen ? (
//                 <ChevronUp className="size-4" />
//               ) : (
//                 <ChevronDown className="size-4" />
//               )}
//             </button>
//             {vehicleDropdownOpen && (
//               <div className="absolute z-30 mt-1 max-h-[420px] w-full overflow-hidden border border-gray-200 bg-white shadow-xl">
//                 <div className="sticky top-0 border-b bg-white p-3">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="search"
//                       value={vehicleSearch}
//                       onChange={(event) => setVehicleSearch(event.target.value)}
//                       placeholder="Search by make, model, trim, stock or VIN..."
//                       className="w-full border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#f15a22]"
//                     />
//                   </div>
//                 </div>
//                 <div className="max-h-[340px] overflow-y-auto">
//                   {filteredVehicles.length === 0 ? (
//                     <p className="p-5 text-center text-sm text-gray-500">No vehicles found.</p>
//                   ) : (
//                     filteredVehicles.map((vehicle) => (
//                       <button
//                         type="button"
//                         key={vehicle.id}
//                         onClick={() => {
//                           setSelectedVehicle(vehicle);
//                           setVehicleDropdownOpen(false);
//                           setVehicleSearch("");
//                         }}
//                         className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-orange-50"
//                       >
//                         <img
//                           src={vehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                           alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
//                           className="size-16 shrink-0 rounded-sm border border-gray-200 object-cover"
//                         />
//                         <span className="min-w-0 flex-1">
//                           <span className="block text-sm font-bold text-gray-800">
//                             {vehicle.year} {vehicle.make} {vehicle.model}
//                           </span>
//                           <span className="block text-xs text-gray-500">
//                             {vehicle.trim || vehicle.bodyType || "Vehicle"}
//                           </span>
//                           <span className="mt-1 block text-xs text-gray-600">
//                             <strong className="text-[#f15a22]">
//                               {vehicle.price != null
//                                 ? vehicle.price.toLocaleString("en-US", {
//                                     style: "currency",
//                                     currency: "USD",
//                                     maximumFractionDigits: 0,
//                                   })
//                                 : "Price unavailable"}
//                             </strong>
//                             {vehicle.mileage != null
//                               ? `  /  ${vehicle.mileage.toLocaleString("en-US")} miles`
//                               : ""}
//                           </span>
//                         </span>
//                       </button>
//                     ))
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//           {selectedVehicle && (
//             <div className="mt-4 flex items-center gap-4 border border-gray-200 p-4">
//               <img
//                 src={selectedVehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                 alt={`${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`}
//                 className="size-20 shrink-0 rounded-sm object-cover"
//               />
//               <div className="min-w-0 flex-1">
//                 <p className="font-bold text-gray-800">
//                   {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {selectedVehicle.trim || selectedVehicle.bodyType || ""}
//                 </p>
//                 <p className="mt-1 text-sm">
//                   <strong className="text-[#f15a22]">
//                     {selectedVehicle.price != null
//                       ? selectedVehicle.price.toLocaleString("en-US", {
//                           style: "currency",
//                           currency: "USD",
//                           maximumFractionDigits: 0,
//                         })
//                       : "Price unavailable"}
//                   </strong>
//                   {selectedVehicle.mileage != null
//                     ? `  /  ${selectedVehicle.mileage.toLocaleString("en-US")} miles`
//                     : ""}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setSelectedVehicle(null)}
//                 aria-label="Remove selected vehicle"
//                 className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600"
//               >
//                 <X className="size-4" />
//               </button>
//             </div>
//           )}
//           {/* Do not send AutoEx's local vehicle ID as Dealer Center ac_vehicle_id. */}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.stock_number"
//               value={selectedVehicle.stock || ""}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model_year"
//               value={String(selectedVehicle.year)}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.manufacturer"
//               value={selectedVehicle.make}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model"
//               value={selectedVehicle.model}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.style"
//               value={selectedVehicle.trim || selectedVehicle.bodyType || ""}
//             />
//           )}
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field label="VIN" name="vehicle.vin" value={selectedVehicle?.vin ?? ""} readOnly />
//             <Field
//               label="Year"
//               name="vehicle.year_display"
//               value={selectedVehicle ? String(selectedVehicle.year) : ""}
//               readOnly
//             />
//             <Field
//               label="Make"
//               name="vehicle.make_display"
//               value={selectedVehicle?.make ?? ""}
//               readOnly
//             />
//             <Field
//               label="Model"
//               name="vehicle.model_display"
//               value={selectedVehicle?.model ?? ""}
//               readOnly
//             />
//             <Field
//               label="Vehicle Price"
//               name="vehicle.price_display"
//               value={
//                 selectedVehicle?.price != null
//                   ? selectedVehicle.price.toLocaleString("en-US", {
//                       style: "currency",
//                       currency: "USD",
//                       maximumFractionDigits: 0,
//                     })
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Mileage"
//               name="vehicle.mileage_display"
//               value={
//                 selectedVehicle?.mileage != null
//                   ? selectedVehicle.mileage.toLocaleString("en-US")
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Down Payment"
//               name="vehicle.down_payment_amount"
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//           </div>
//           <div className="mt-4">
//             <TextAreaField
//               label="Vehicle Interested In / Additional Vehicle Notes"
//               name="vehicle.vehicle_interested_in"
//             />
//           </div>
//           <p className="mt-2 text-xs text-gray-500">
//             Vehicle price, mileage and VIN are shown for reference. Dealer Center's documented
//             selected-inventory XML fields are stock number, model year, manufacturer, model, style
//             and its own ac_vehicle_id if required.
//           </p>
//           {/* Dealer Center accepts one trade-in description and one payoff value. */}
//           <SectionTitle>Trade-In Information</SectionTitle>
//           <ExpandSectionButton
//             label="Trade-In"
//             expanded={showTradeIn}
//             onClick={() => setShowTradeIn((visible) => !visible)}
//           />
//           {showTradeIn && <TradeInFields />}
//           {/* PRIMARY APPLICANT */}
//           <SectionTitle>Primary Applicant Information</SectionTitle>
//           <h3 className="mb-5 text-xl font-bold text-[#333333]">Contact Information</h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="First Name"
//               name="primary.first_name"
//               required
//               maxLength={50}
//               autoComplete="given-name"
//             />
//             <Field
//               label="Middle Name"
//               name="primary.middle_name"
//               maxLength={50}
//               autoComplete="additional-name"
//             />
//             <Field
//               label="Last Name"
//               name="primary.last_name"
//               required
//               maxLength={50}
//               autoComplete="family-name"
//             />
//             <Field
//               label="Social Security Number"
//               name="primary.ssn"
//               inputMode="numeric"
//               maxLength={11}
//               autoComplete="off"
//             />
//             <Field label="Date of Birth" name="primary.dob" type="date" required />
//             <Field
//               label="Email Address"
//               name="primary.email_address"
//               type="email"
//               required
//               maxLength={255}
//               autoComplete="email"
//             />
//             <Field
//               label="Home Phone"
//               name="primary.home_phone"
//               type="tel"
//               inputMode="tel"
//               autoComplete="tel"
//             />
//             <Field label="Mobile Phone" name="primary.mobile_phone" type="tel" inputMode="tel" />
//             <Field label="Other Phone" name="primary.other_phone" type="tel" inputMode="tel" />
//             <Field
//               label="Driver's License Number"
//               name="primary.drivers_license_id_number"
//               maxLength={25}
//             />
//             <StateField label="Driver's License State" name="primary.drivers_license_state" />
//             <Field
//               label="Driver's License Issue Date"
//               name="primary.drivers_license_issue_date"
//               type="date"
//             />
//             <Field
//               label="Driver's License Expiration Date"
//               name="primary.drivers_license_exp_date"
//               type="date"
//             />
//           </div>
//           <SectionTitle>Residence Information</SectionTitle>
//           <AddressFields prefix="primary.current_address" title="Current Address" requiredAddress />
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Years at Current Address"
//               name="primary.years_at_address"
//               type="number"
//               min={0}
//               step={1}
//               required
//             />
//             <Field
//               label="Months at Current Address"
//               name="primary.months_at_address"
//               type="number"
//               min={0}
//               max={11}
//               step={1}
//               required
//             />
//             <SelectField
//               label="Residence Ownership"
//               name="primary.residence_owned_by"
//               options={["Rent", "Own"]}
//               required
//             />
//             <Field
//               label="Landlord / Mortgage Company"
//               name="primary.landlord_mortgage_co_name"
//               maxLength={50}
//             />
//             <Field
//               label="Landlord Phone"
//               name="primary.landlord_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field
//               label="Current Monthly Residence Cost"
//               name="primary.current_residence_monthly_cost"
//               type="number"
//               min={0}
//               step={1}
//             />
//           </div>
//           <div className="mt-6">
//             <ExpandSectionButton
//               label="Previous Address"
//               expanded={showPreviousAddress}
//               onClick={() => setShowPreviousAddress((visible) => !visible)}
//             />
//             {showPreviousAddress && (
//               <div className="mt-4 border border-gray-200 bg-white p-4 sm:p-5">
//                 <AddressFields prefix="primary.previous_address" title="Previous Address Details" />
//                 <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//                   <Field
//                     label="Years at Previous Address"
//                     name="primary.years_at_prev_address"
//                     type="number"
//                     min={0}
//                     step={1}
//                   />
//                   <Field
//                     label="Months at Previous Address"
//                     name="primary.months_at_prev_address"
//                     type="number"
//                     min={0}
//                     max={11}
//                     step={1}
//                   />
//                 </div>
//               </div>
//             )}
//           </div>
//           {/* CURRENT EMPLOYMENT */}
//           <SectionTitle>Employment Information</SectionTitle>
//           <EmploymentFields
//             prefix="primary.current_employment_data"
//             title="Current Employment"
//             includeAddress
//             includeIncomeType
//             useIncomeFrequency
//           />
//           <div className="mt-6">
//             <ExpandSectionButton
//               label="Previous Employment"
//               expanded={showPreviousEmployment}
//               onClick={() => setShowPreviousEmployment((visible) => !visible)}
//             />
//             {showPreviousEmployment && (
//               <EmploymentFields
//                 prefix="primary.previous_employment_data"
//                 title="Previous Employment"
//                 includeAddress
//                 includeStatus={false}
//                 includeWorkPhone={false}
//                 incomeLabel="Previous Monthly Gross Income"
//               />
//             )}
//           </div>
//           {/* OTHER INCOME / BANK / REFERENCE */}
//           <SectionTitle>Additional Financial Information</SectionTitle>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Other Income Amount"
//               name="primary.other_income_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="Other Income Source" name="primary.other_income_source" maxLength={50} />
//             <Field
//               label="Other Income Phone"
//               name="primary.other_income_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field label="Checking Bank Name" name="primary.checking_bank_name" maxLength={50} />
//             <Field label="Savings Bank Name" name="primary.savings_bank_name" maxLength={50} />
//             <Field
//               label="Direct Deposit Bank Name"
//               name="primary.direct_deposit_bank_name"
//               maxLength={50}
//             />
//           </div>
//           <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//             <h3 className="mb-4 text-lg font-bold text-gray-800">Nearest Living Relative</h3>
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <Field
//                 label="Relative's Name"
//                 name="primary.nearest_living_relative_name"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's Phone"
//                 name="primary.nearest_living_relative_phone"
//                 type="tel"
//                 inputMode="tel"
//               />
//               <Field
//                 label="Relative's Address"
//                 name="primary.nearest_living_relative_address"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's City"
//                 name="primary.nearest_living_relative_city"
//                 maxLength={50}
//               />
//               <StateField label="Relative's State" name="primary.nearest_living_relative_state" />
//               <Field
//                 label="Relative's ZIP Code"
//                 name="primary.nearest_living_relative_zip"
//                 maxLength={10}
//               />
//             </div>
//           </div>
//           {/* DealerCenter Prospect API v2 documents one first_coapplicant_data section. */}
//           <SectionTitle>Co-Applicant</SectionTitle>
//           <div className="flex flex-wrap gap-3">
//             <button
//               type="button"
//               onClick={() => setShowFirstCoApplicant((visible) => !visible)}
//               className="inline-flex items-center gap-2 rounded-sm bg-[#f15a22] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18]"
//             >
//               <PlusCircle className="size-4" />
//               {showFirstCoApplicant ? "Remove Co-Applicant" : "Add Co-Applicant"}
//             </button>
//           </div>
//           {showFirstCoApplicant && (
//             <CoApplicantFields prefix="first_coapplicant" title="Co-Applicant Information" />
//           )}
//           {/* PDF-documented general application comments. */}
//           <SectionTitle>Additional Comments</SectionTitle>
//           <TextAreaField label="Comments" name="comments" rows={4} />
//           {/* AutoEx-only preferences: retained in the form but not mapped to undocumented DealerCenter XML tags. */}
//           <SectionTitle>Additional Financing Preferences</SectionTitle>
//           {/* <p className="mb-4 text-sm text-gray-500">
//             These are retained as AutoEx form information. They are not mapped to Dealer Center XML
//             because the supplied API document does not define corresponding fields.
//           </p> */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <Field
//               label="Desired Loan Amount"
//               name="autoex_preferences.desired_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <SelectField
//               label="Desired Loan Term"
//               name="autoex_preferences.loan_term"
//               options={[
//                 "24 Months",
//                 "36 Months",
//                 "48 Months",
//                 "60 Months",
//                 "72 Months",
//                 "84 Months",
//               ]}
//             />
//             <Field
//               label="Desired Monthly Payment"
//               name="autoex_preferences.desired_monthly_payment"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="License County (AutoEx only)" name="autoex_preferences.license_county" />
//           </div>
//           <div className="mt-5">
//             <span className={labelClass}>Are you the primary driver for the selected vehicle?</span>
//             <div className="mt-3 flex gap-5 text-sm text-gray-700">
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="Yes" /> Yes
//               </label>
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="No" /> No
//               </label>
//             </div>
//           </div>
//           {/* CONSENT */}
//           <SectionTitle>Authorization and Consent</SectionTitle>
//           <div className="space-y-4 text-xs leading-6 text-gray-600">
//             <p>
//               I agree that by submitting this application, I authorize this dealership, as well as
//               any potential financing source this dealership presents this application to, to obtain
//               my credit report from any credit reporting agency used to complete an investigation of
//               my credit.
//             </p>
//             <p>
//               By submitting this application, I certify that all information herein is true and
//               complete. I agree I am providing this information to the dealer identified in this
//               application and acknowledge that my information may be shared pursuant to the dealer's
//               privacy policy. I hereby authorize this dealer, and any financial institution engaged
//               as a service provider by this dealer, to retain this application and to check and
//               verify my credit, employment and salary history. By submitting this application, I
//               authorize this dealer and/or financial institutions, as they consider necessary and
//               appropriate, to obtain consumer credit reports on me periodically and to gather
//               employment history in order to determine financing eligibility.
//             </p>
//           </div>
//           <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
//             <input type="checkbox" name="consent.agree_terms" value="true" required />I accept these
//             terms.
//           </label>
//           {submissionMessage && (
//             <div
//               role={submissionStatus === "error" ? "alert" : "status"}
//               aria-live="polite"
//               className={`mt-5 border p-4 text-sm ${
//                 submissionStatus === "success"
//                   ? "border-green-200 bg-green-50 text-green-900"
//                   : submissionStatus === "unknown"
//                     ? "border-amber-200 bg-amber-50 text-amber-900"
//                     : "border-orange-200 bg-orange-50 text-orange-900"
//               }`}
//             >
//               <p>{submissionMessage}</p>
//               {prospectId && (
//                 <p className="mt-2 break-all font-semibold">
//                   Dealer Center Prospect ID: {prospectId}
//                 </p>
//               )}
//             </div>
//           )}
//           <button
//             type="submit"
//             disabled={
//               isSubmitting || submissionStatus === "success" || submissionStatus === "unknown"
//             }
//             className="mt-6 rounded-sm bg-[#f15a22] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSubmitting
//               ? "Submitting Application..."
//               : submissionStatus === "success"
//                 ? "Application Submitted"
//                 : "Submit Application"}
//           </button>
//         </form>
//       </main>
//     </>
//   );
// }
//-----------------
// import { useEffect, useMemo, useState, type FormEvent, useRef } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { useSuspenseQuery } from "@tanstack/react-query";
// import { ChevronDown, ChevronUp, PlusCircle, X, Search } from "lucide-react";
// import { PageTitle } from "@/components/common/PageTitle";
// import { inventoryQuery } from "@/lib/inventory.functions";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// export const Route = createFileRoute("/loan-application")({
//   validateSearch: (search: Record<string, unknown>) => ({
//     vehicleId: typeof search["vehicleId"] === "string" ? search["vehicleId"] : undefined,
//   }),
//   component: LoanApplicationPage,
// });
// const inputClass =
//   "mt-1 h-12 w-full min-w-0 rounded-sm border border-gray-300 bg-white px-3 text-base text-gray-800 outline-none transition focus:border-[#f15a22] focus:ring-1 focus:ring-[#f15a22]";
// const readonlyClass =
//   "mt-1 h-12 w-full min-w-0 rounded-sm border border-gray-300 bg-gray-100 px-3 text-base text-gray-700 outline-none";
// const labelClass = "block text-sm text-gray-700";
// const sectionHeadingClass = "mb-5 mt-10 text-2xl font-bold text-[#333333]";
// const US_STATES = [
//   ["AL", "Alabama"],
//   ["AK", "Alaska"],
//   ["AZ", "Arizona"],
//   ["AR", "Arkansas"],
//   ["CA", "California"],
//   ["CO", "Colorado"],
//   ["CT", "Connecticut"],
//   ["DE", "Delaware"],
//   ["DC", "District of Columbia"],
//   ["FL", "Florida"],
//   ["GA", "Georgia"],
//   ["HI", "Hawaii"],
//   ["ID", "Idaho"],
//   ["IL", "Illinois"],
//   ["IN", "Indiana"],
//   ["IA", "Iowa"],
//   ["KS", "Kansas"],
//   ["KY", "Kentucky"],
//   ["LA", "Louisiana"],
//   ["ME", "Maine"],
//   ["MD", "Maryland"],
//   ["MA", "Massachusetts"],
//   ["MI", "Michigan"],
//   ["MN", "Minnesota"],
//   ["MS", "Mississippi"],
//   ["MO", "Missouri"],
//   ["MT", "Montana"],
//   ["NE", "Nebraska"],
//   ["NV", "Nevada"],
//   ["NH", "New Hampshire"],
//   ["NJ", "New Jersey"],
//   ["NM", "New Mexico"],
//   ["NY", "New York"],
//   ["NC", "North Carolina"],
//   ["ND", "North Dakota"],
//   ["OH", "Ohio"],
//   ["OK", "Oklahoma"],
//   ["OR", "Oregon"],
//   ["PA", "Pennsylvania"],
//   ["RI", "Rhode Island"],
//   ["SC", "South Carolina"],
//   ["SD", "South Dakota"],
//   ["TN", "Tennessee"],
//   ["TX", "Texas"],
//   ["UT", "Utah"],
//   ["VT", "Vermont"],
//   ["VA", "Virginia"],
//   ["WA", "Washington"],
//   ["WV", "West Virginia"],
//   ["WI", "Wisconsin"],
//   ["WY", "Wyoming"],
// ] as const;
// // Values are the exact enum strings documented by DealerCenter's Prospect API.
// const EMPLOYMENT_STATUSES: readonly Option[] = [
//   { value: "EmployedFullTime", label: "Employed Full Time" },
//   { value: "EmployedPartTime", label: "Employed Part Time" },
//   { value: "TemporarySeasonal", label: "Temporary / Seasonal" },
//   { value: "ActiveMilitary", label: "Active Military" },
//   { value: "SSIRetired", label: "SSI / Retired" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "Unemployed", label: "Unemployed" },
//   { value: "Other", label: "Other" },
// ];
// const INCOME_TYPES: readonly Option[] = [
//   { value: "W2", label: "W-2" },
//   { value: "FixedIncome", label: "Fixed Income" },
//   { value: "SelfEmployed", label: "Self-Employed" },
//   { value: "CashIncome", label: "Cash Income" },
//   { value: "TurboPass", label: "TurboPass" },
//   { value: "Military", label: "Military" },
//   { value: "SelfEmployedBusiness", label: "Self-Employed Business" },
// ];
// type Option = { value: string; label: string };
// /** Convert dotted HTML field names (for example primary.first_name) into nested JSON. */
// function formDataToNestedObject(formData: FormData): Record<string, unknown> {
//   const root: Record<string, unknown> = {};
//   for (const [key, rawValue] of formData.entries()) {
//     if (typeof rawValue !== "string") continue;
//     const parts = key.split(".").filter(Boolean);
//     if (parts.length === 0) continue;
//     let current = root;
//     for (let index = 0; index < parts.length - 1; index += 1) {
//       const part = parts[index]!;
//       const existing = current[part];
//       if (typeof existing !== "object" || existing === null || Array.isArray(existing)) {
//         current[part] = {};
//       }
//       current = current[part] as Record<string, unknown>;
//     }
//     current[parts[parts.length - 1]!] = rawValue.trim();
//   }
//   return root;
// }
// const API_BASE_URL = (
//   import.meta.env.DEV
//     ? import.meta.env.VITE_API_URL || "http://localhost:5000"
//     : "https://shakeela5.sg-host.com"
// ).replace(/\/+$/, "");
// const SUBMISSION_SESSION_KEY = "autoex.loanApplication.lastSubmission";
// // Stores only a random submission reference/status and DealerCenter prospect GUID.
// // Applicant details, SSN, DOB, and the submitted payload are never stored here.
// function saveSubmissionSession(value: {
//   submissionId: string;
//   status: string;
//   prospectId?: string;
// }) {
//   try {
//     sessionStorage.setItem(SUBMISSION_SESSION_KEY, JSON.stringify(value));
//   } catch {
//     // The in-component submission lock still prevents a double-click if storage is unavailable.
//   }
// }
// function clearSubmissionSession() {
//   try {
//     sessionStorage.removeItem(SUBMISSION_SESSION_KEY);
//   } catch {
//     // Ignore storage restrictions; backend idempotency remains authoritative for a reused ID.
//   }
// }
// type FieldProps = {
//   label: string;
//   name: string;
//   placeholder?: string;
//   type?: string;
//   required?: boolean;
//   value?: string;
//   readOnly?: boolean;
//   maxLength?: number;
//   min?: number;
//   step?: number;
//   inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
//   autoComplete?: string;
// };
// function SectionTitle({ children }: { children: string }) {
//   return <h2 className={sectionHeadingClass}>{children}</h2>;
// }
// function Field({
//   label,
//   name,
//   placeholder,
//   type = "text",
//   required = false,
//   value,
//   readOnly = false,
//   maxLength,
//   min,
//   step,
//   inputMode,
//   autoComplete,
// }: FieldProps) {
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <input
//         className={readOnly ? readonlyClass : inputClass}
//         name={name}
//         type={type}
//         placeholder={placeholder ?? label}
//         required={required}
//         value={value}
//         readOnly={readOnly}
//         maxLength={maxLength}
//         min={min}
//         step={step}
//         inputMode={inputMode}
//         autoComplete={autoComplete}
//       />
//     </label>
//   );
// }
// function SelectField({
//   label,
//   name,
//   options,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   options: string[] | readonly Option[];
//   required?: boolean;
// }) {
//   const normalizedOptions: Option[] = options.map((option) =>
//     typeof option === "string" ? { value: option, label: option } : option,
//   );
//   return (
//     <label className={labelClass}>
//       {label}
//       {required ? "*" : ""}
//       <select className={inputClass} name={name} required={required} defaultValue="">
//         <option value="" disabled>
//           Select {label}
//         </option>
//         {normalizedOptions.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     </label>
//   );
// }
// function TextAreaField({
//   label,
//   name,
//   rows = 3,
//   placeholder,
// }: {
//   label: string;
//   name: string;
//   rows?: number;
//   placeholder?: string;
// }) {
//   return (
//     <label className={labelClass}>
//       {label}
//       <textarea className={inputClass} name={name} rows={rows} placeholder={placeholder ?? label} />
//     </label>
//   );
// }
// function StateField({
//   label,
//   name,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   required?: boolean;
// }) {
//   const options: Option[] = US_STATES.map(([value, stateName]) => ({ value, label: stateName }));
//   return <SelectField label={label} name={name} options={options} required={required} />;
// }
// function AddressFields({
//   prefix,
//   title,
//   requiredAddress = false,
// }: {
//   prefix: string;
//   title: string;
//   requiredAddress?: boolean;
// }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Number" name={`${prefix}.street_no`} required={requiredAddress} />
//         <Field label="Street Name" name={`${prefix}.street_name`} required={requiredAddress} />
//         <Field label="Apartment / Unit" name={`${prefix}.apt_no`} />
//         <Field label="City" name={`${prefix}.city`} required={requiredAddress} />
//         <StateField label="State" name={`${prefix}.state`} required={requiredAddress} />
//         <Field
//           label="ZIP Code"
//           name={`${prefix}.zip_code`}
//           required={requiredAddress}
//           maxLength={10}
//         />
//       </div>
//     </div>
//   );
// }
// function EmployerAddressFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <div className="mt-5">
//       <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="Street Name" name={`${prefix}.street_name`} />
//         <Field label="Suite / Unit" name={`${prefix}.suite_no`} />
//         <Field label="City" name={`${prefix}.city`} />
//         <StateField label="State" name={`${prefix}.state`} />
//         <Field label="ZIP Code" name={`${prefix}.zip_code`} maxLength={10} />
//       </div>
//     </div>
//   );
// }
// function EmploymentFields({
//   prefix,
//   title,
//   includeAddress = false,
//   includeStatus = true,
//   includeWorkPhone = true,
//   includeIncomeType = false,
//   useIncomeFrequency = false,
//   incomeLabel = "Monthly Gross Income",
// }: {
//   prefix: string;
//   title: string;
//   includeAddress?: boolean;
//   includeStatus?: boolean;
//   includeWorkPhone?: boolean;
//   includeIncomeType?: boolean;
//   useIncomeFrequency?: boolean;
//   incomeLabel?: string;
// }) {
//   return (
//     <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-lg font-bold text-gray-800">{title}</h3>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {includeStatus && (
//           <SelectField
//             label="Employment Status"
//             name={`${prefix}.employment_status`}
//             options={EMPLOYMENT_STATUSES}
//           />
//         )}
//         <Field label="Employer Name" name={`${prefix}.employed_by`} maxLength={50} />
//         {includeIncomeType && (
//           <SelectField label="Income Type" name={`${prefix}.income_type`} options={INCOME_TYPES} />
//         )}
//         {includeWorkPhone && (
//           <Field
//             label="Work Phone"
//             name={`${prefix}.work_phone`}
//             type="tel"
//             inputMode="tel"
//             maxLength={50}
//           />
//         )}
//         <Field
//           label="Years Employed"
//           name={`${prefix}.years_employed`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months Employed"
//           name={`${prefix}.months_employed`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <Field label="Job Title" name={`${prefix}.job_title`} maxLength={50} />
//         {useIncomeFrequency ? (
//           <>
//             <Field
//               label="Gross Income Amount"
//               name={`${prefix}.gross_income_amount`}
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//             <SelectField
//               label="Income Interval"
//               name={`${prefix}.income_interval`}
//               options={["Weekly", "Biweekly", "Monthly", "Yearly"]}
//             />
//           </>
//         ) : (
//           <Field
//             label={incomeLabel}
//             name={`${prefix}.monthly_gross`}
//             type="number"
//             min={0}
//             step={1}
//             inputMode="numeric"
//           />
//         )}
//         <Field label="Supervisor Name" name={`${prefix}.supervisor_name`} maxLength={50} />
//         <Field
//           label="Supervisor Phone"
//           name={`${prefix}.supervisor_phone`}
//           type="tel"
//           inputMode="tel"
//           maxLength={10}
//         />
//       </div>
//       {includeAddress && (
//         <EmployerAddressFields prefix={`${prefix}.emp_address`} title="Employer Address" />
//       )}
//     </div>
//   );
// }
// function CoApplicantFields({ prefix, title }: { prefix: string; title: string }) {
//   return (
//     <section className="mt-6 border border-gray-200 p-4 sm:p-5">
//       <h3 className="mb-4 text-xl font-bold text-gray-800">{title}</h3>
//       <p className="mb-4 text-sm text-gray-500">
//         Complete this section when another person is applying jointly. Leave it empty when there is
//         no co-applicant.
//       </p>
//       <h4 className="mb-3 font-semibold text-gray-800">Contact Information</h4>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="First Name" name={`${prefix}.first_name`} maxLength={50} />
//         <Field label="Middle Name" name={`${prefix}.middle_name`} maxLength={50} />
//         <Field label="Last Name" name={`${prefix}.last_name`} maxLength={50} />
//         <Field
//           label="Social Security Number"
//           name={`${prefix}.ssn`}
//           inputMode="numeric"
//           maxLength={11}
//           autoComplete="off"
//         />
//         <Field label="Date of Birth" name={`${prefix}.dob`} type="date" />
//         <Field
//           label="Email Address"
//           name={`${prefix}.email_address`}
//           type="email"
//           maxLength={255}
//         />
//         <Field label="Home Phone" name={`${prefix}.home_phone`} type="tel" inputMode="tel" />
//         <Field label="Mobile Phone" name={`${prefix}.mobile_phone`} type="tel" inputMode="tel" />
//         <Field label="Other Phone" name={`${prefix}.other_phone`} type="tel" inputMode="tel" />
//         <Field
//           label="Driver's License Number"
//           name={`${prefix}.drivers_license_id_number`}
//           maxLength={25}
//         />
//         <StateField label="Driver's License State" name={`${prefix}.drivers_license_state`} />
//         <Field
//           label="Driver's License Issue Date"
//           name={`${prefix}.drivers_license_issue_date`}
//           type="date"
//         />
//         <Field
//           label="Driver's License Expiration Date"
//           name={`${prefix}.drivers_license_exp_date`}
//           type="date"
//         />
//       </div>
//       <AddressFields prefix={`${prefix}.current_address`} title="Current Address" />
//       <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field
//           label="Years at Current Address"
//           name={`${prefix}.years_at_address`}
//           type="number"
//           min={0}
//           step={1}
//         />
//         <Field
//           label="Months at Current Address"
//           name={`${prefix}.months_at_address`}
//           type="number"
//           min={0}
//           max={11}
//           step={1}
//         />
//         <SelectField
//           label="Residence Ownership"
//           name={`${prefix}.residence_owned_by`}
//           options={["Rent", "Own"]}
//         />
//         <Field
//           label="Monthly Residence Cost"
//           name={`${prefix}.current_residence_monthly_cost`}
//           type="number"
//           min={0}
//           step={1}
//         />
//       </div>
//       <EmploymentFields
//         prefix={`${prefix}.current_employment_data`}
//         title="Current Employment"
//         includeIncomeType
//       />
//     </section>
//   );
// }
// function TradeInFields() {
//   return (
//     <div className="mt-4 w-full border border-gray-200 bg-white p-5 sm:p-6">
//       <h3 className="mb-4 text-lg font-bold text-gray-800">Trade-In Vehicle (Optional)</h3>
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         <Field label="VIN" name="tradeIn.vin" placeholder="VIN" maxLength={17} />
//         <Field label="Year" name="tradeIn.year" placeholder="Year" type="number" min={1900} max={2100} step={1} />
//         <Field label="Make" name="tradeIn.make" placeholder="Make" />
//         <Field label="Model" name="tradeIn.model" placeholder="Model" />
//         <Field label="Mileage" name="tradeIn.mileage" placeholder="Mileage" type="number" min={0} step={1} inputMode="numeric" />
//         <Field label="Outstanding Trade-In Payoff" name="vehicle.trade_in_payoff" type="number" min={0} step={1} inputMode="numeric" />
//       </div>
//     </div>
//   );
// }

// function LoanApplicationPage() {
//   const { vehicleId } = Route.useSearch();
//   const { data: vehicles } = useSuspenseQuery(inventoryQuery());
//   const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
//   const [vehicleSearch, setVehicleSearch] = useState("");
//   const [selectedVehicle, setSelectedVehicle] = useState<VehicleSummary | null>(null);
//   const [showFirstCoApplicant, setShowFirstCoApplicant] = useState(false);
//   const [showTradeIn, setShowTradeIn] = useState(false);
//   const [showPreviousAddress, setShowPreviousAddress] = useState(false);
//   const [showPreviousEmployment, setShowPreviousEmployment] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionStatus, setSubmissionStatus] = useState<
//     "idle" | "success" | "error" | "unknown"
//   >("idle");
//   const [submissionMessage, setSubmissionMessage] = useState("");
//   const [prospectId, setProspectId] = useState("");
//   const submitLock = useRef(false);
//   useEffect(() => {
//     try {
//       const saved = sessionStorage.getItem(SUBMISSION_SESSION_KEY);
//       if (!saved) return;
//       const previous = JSON.parse(saved) as { status?: string; prospectId?: string };
//       if (previous.status === "SUCCESS" && previous.prospectId) {
//         setSubmissionStatus("success");
//         setProspectId(previous.prospectId);
//         setSubmissionMessage(
//           "This application was already submitted successfully in this browser session.",
//         );
//         submitLock.current = true;
//       } else if (previous.status === "SUBMITTING" || previous.status === "UNKNOWN") {
//         setSubmissionStatus("unknown");
//         setSubmissionMessage(
//           "A previous submission may have reached Dealer Center, but its response was not confirmed. Contact AutoEx staff before submitting again.",
//         );
//         submitLock.current = true;
//       }
//     } catch {
//       clearSubmissionSession();
//     }
//   }, []);
//   useEffect(() => {
//     if (!vehicleId) return;
//     const vehicle = vehicles.find((item) => String(item.id) === String(vehicleId));
//     if (vehicle) setSelectedVehicle(vehicle);
//   }, [vehicleId, vehicles]);
//   const filteredVehicles = useMemo(() => {
//     const normalize = (value: unknown) =>
//       String(value ?? "")
//         .toLowerCase()
//         .replace(/[\s-]+/g, "");
//     const query = normalize(vehicleSearch);
//     if (!query) return vehicles;
//     return vehicles.filter((vehicle) =>
//       [vehicle.year, vehicle.make, vehicle.model, vehicle.trim, vehicle.stock, vehicle.vin].some(
//         (field) => normalize(field).includes(query),
//       ),
//     );
//   }, [vehicles, vehicleSearch]);
//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setSubmissionMessage("");
//     setProspectId("");
//     if (
//       submitLock.current ||
//       isSubmitting ||
//       submissionStatus === "success" ||
//       submissionStatus === "unknown"
//     )
//       return;
//     const form = event.currentTarget;
//     if (!form.reportValidity()) return;
//     if (!selectedVehicle) {
//       setVehicleDropdownOpen(true);
//       setSubmissionStatus("error");
//       setSubmissionMessage("Please select a vehicle before submitting.");
//       return;
//     }
//     if (!selectedVehicle.stock) {
//       setSubmissionStatus("error");
//       setSubmissionMessage(
//         "The selected vehicle is missing its stock number. Please contact AutoEx.",
//       );
//       return;
//     }
//     const formData = new FormData(form);
//     const phoneValues = [
//       formData.get("primary.home_phone"),
//       formData.get("primary.mobile_phone"),
//       formData.get("primary.other_phone"),
//     ];
//     if (!phoneValues.some((value) => typeof value === "string" && value.trim())) {
//       setSubmissionStatus("error");
//       setSubmissionMessage("Enter at least one home, mobile or other phone number.");
//       return;
//     }
//     // Never send the AutoEx database ID as Dealer Center's ac_vehicle_id.
//     // The backend reloads the selected vehicle from PostgreSQL using its VIN.
//     const payload = formDataToNestedObject(formData);
//     // Keep the documented DealerCenter payload shape: the UI's structured trade-in
//     // fields are combined into the single vehicle.trade_in_description field.
//     const tradeIn = payload["tradeIn"] as Record<string, unknown> | undefined;
//     if (tradeIn) {
//       const tradeInParts = [
//         tradeIn["year"],
//         tradeIn["make"],
//         tradeIn["model"],
//         tradeIn["vin"] ? `VIN: ${String(tradeIn["vin"])}` : "",
//         tradeIn["mileage"] !== undefined && tradeIn["mileage"] !== ""
//           ? `${String(tradeIn["mileage"])} miles`
//           : "",
//       ].map((value) => String(value ?? "").trim()).filter(Boolean);
//       const vehiclePayload = payload["vehicle"] as Record<string, unknown>;
//       vehiclePayload["trade_in_description"] = tradeInParts.join(" ");
//       delete payload["tradeIn"];
//     }
//     const submissionId = crypto.randomUUID();
//     payload["submissionId"] = submissionId;
//     submitLock.current = true;
//     saveSubmissionSession({ submissionId, status: "SUBMITTING" });
//     setIsSubmitting(true);
//     setSubmissionStatus("idle");
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/loan-application`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(payload),
//         credentials: "omit",
//       });
//       const result = (await response.json().catch(() => null)) as {
//         success?: boolean;
//         prospectId?: string;
//         submissionId?: string;
//         code?: string;
//         message?: string;
//       } | null;
//       if (!response.ok || !result?.success) {
//         const isUnknown =
//           result?.code === "SUBMISSION_UNKNOWN" || result?.code === "SUBMISSION_IN_PROGRESS";
//         setSubmissionStatus(isUnknown ? "unknown" : "error");
//         if (isUnknown) {
//           saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         } else {
//           clearSubmissionSession();
//           submitLock.current = false;
//         }
//         setSubmissionMessage(
//           result?.message ||
//             (isUnknown
//               ? "Dealer Center's response could not be confirmed. Do not submit again until AutoEx staff verifies the application status."
//               : "The application could not be submitted. Check the information and try again."),
//         );
//         return;
//       }
//       if (!result.prospectId) {
//         setSubmissionStatus("unknown");
//         saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//         setSubmissionMessage(
//           "Dealer Center responded, but AutoEx could not verify the prospect ID. Do not submit again until the application is checked.",
//         );
//         return;
//       }
//       setProspectId(result.prospectId);
//       saveSubmissionSession({ submissionId, status: "SUCCESS", prospectId: result.prospectId });
//       setSubmissionStatus("success");
//       setSubmissionMessage("Your application was successfully submitted to Dealer Center.");
//     } catch {
//       // A browser/network failure does not prove that the upstream POST failed.
//       // Prevent an immediate duplicate submission until the backend status is checked.
//       setSubmissionStatus("unknown");
//       saveSubmissionSession({ submissionId, status: "UNKNOWN" });
//       setSubmissionMessage(
//         "We could not confirm the submission response. Do not submit again yet. Please contact AutoEx so the Dealer Center prospect can be checked first.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   }
//   return (
//     <>
//       <PageTitle title="Auto Loan Financing in Irving, TX" />
//       <main className="mx-auto w-[92%] max-w-none px-0 py-10 sm:py-14">
//         <form onSubmit={handleSubmit}>
//           {/* VEHICLE: Dealer Center selected_from_inventory fields */}
//           <SectionTitle>Vehicle Information</SectionTitle>
//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => setVehicleDropdownOpen((open) => !open)}
//               className="flex w-full items-center justify-between border border-gray-200 bg-white px-4 py-4 text-left text-sm text-gray-700 transition hover:border-[#f15a22]"
//               aria-expanded={vehicleDropdownOpen}
//             >
//               <span>
//                 {selectedVehicle
//                   ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
//                   : "Select a Vehicle to Finance"}
//               </span>
//               {vehicleDropdownOpen ? (
//                 <ChevronUp className="size-4" />
//               ) : (
//                 <ChevronDown className="size-4" />
//               )}
//             </button>
//             {vehicleDropdownOpen && (
//               <div className="absolute z-30 mt-1 max-h-[420px] w-full overflow-hidden border border-gray-200 bg-white shadow-xl">
//                 <div className="sticky top-0 border-b bg-white p-3">
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="search"
//                       value={vehicleSearch}
//                       onChange={(event) => setVehicleSearch(event.target.value)}
//                       placeholder="Search by make, model, trim, stock or VIN..."
//                       className="w-full border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#f15a22]"
//                     />
//                   </div>
//                 </div>
//                 <div className="max-h-[340px] overflow-y-auto">
//                   {filteredVehicles.length === 0 ? (
//                     <p className="p-5 text-center text-sm text-gray-500">No vehicles found.</p>
//                   ) : (
//                     filteredVehicles.map((vehicle) => (
//                       <button
//                         type="button"
//                         key={vehicle.id}
//                         onClick={() => {
//                           setSelectedVehicle(vehicle);
//                           setVehicleDropdownOpen(false);
//                           setVehicleSearch("");
//                         }}
//                         className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-orange-50"
//                       >
//                         <img
//                           src={vehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                           alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
//                           className="size-16 shrink-0 rounded-sm border border-gray-200 object-cover"
//                         />
//                         <span className="min-w-0 flex-1">
//                           <span className="block text-sm font-bold text-gray-800">
//                             {vehicle.year} {vehicle.make} {vehicle.model}
//                           </span>
//                           <span className="block text-xs text-gray-500">
//                             {vehicle.trim || vehicle.bodyType || "Vehicle"}
//                           </span>
//                           <span className="mt-1 block text-xs text-gray-600">
//                             <strong className="text-[#f15a22]">
//                               {vehicle.price != null
//                                 ? vehicle.price.toLocaleString("en-US", {
//                                     style: "currency",
//                                     currency: "USD",
//                                     maximumFractionDigits: 0,
//                                   })
//                                 : "Price unavailable"}
//                             </strong>
//                             {vehicle.mileage != null
//                               ? `  /  ${vehicle.mileage.toLocaleString("en-US")} miles`
//                               : ""}
//                           </span>
//                         </span>
//                       </button>
//                     ))
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//           {selectedVehicle && (
//             <div className="mt-4 flex items-center gap-4 border border-gray-200 p-4">
//               <img
//                 src={selectedVehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
//                 alt={`${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`}
//                 className="size-20 shrink-0 rounded-sm object-cover"
//               />
//               <div className="min-w-0 flex-1">
//                 <p className="font-bold text-gray-800">
//                   {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {selectedVehicle.trim || selectedVehicle.bodyType || ""}
//                 </p>
//                 <p className="mt-1 text-sm">
//                   <strong className="text-[#f15a22]">
//                     {selectedVehicle.price != null
//                       ? selectedVehicle.price.toLocaleString("en-US", {
//                           style: "currency",
//                           currency: "USD",
//                           maximumFractionDigits: 0,
//                         })
//                       : "Price unavailable"}
//                   </strong>
//                   {selectedVehicle.mileage != null
//                     ? `  /  ${selectedVehicle.mileage.toLocaleString("en-US")} miles`
//                     : ""}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setSelectedVehicle(null)}
//                 aria-label="Remove selected vehicle"
//                 className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600"
//               >
//                 <X className="size-4" />
//               </button>
//             </div>
//           )}
//           {/* Do not send AutoEx's local vehicle ID as Dealer Center ac_vehicle_id. */}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.stock_number"
//               value={selectedVehicle.stock || ""}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model_year"
//               value={String(selectedVehicle.year)}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.manufacturer"
//               value={selectedVehicle.make}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.model"
//               value={selectedVehicle.model}
//             />
//           )}
//           {selectedVehicle && (
//             <input
//               type="hidden"
//               name="vehicle.selected_from_inventory.style"
//               value={selectedVehicle.trim || selectedVehicle.bodyType || ""}
//             />
//           )}
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field label="VIN" name="vehicle.vin" value={selectedVehicle?.vin ?? ""} readOnly />
//             <Field
//               label="Year"
//               name="vehicle.year_display"
//               value={selectedVehicle ? String(selectedVehicle.year) : ""}
//               readOnly
//             />
//             <Field
//               label="Make"
//               name="vehicle.make_display"
//               value={selectedVehicle?.make ?? ""}
//               readOnly
//             />
//             <Field
//               label="Model"
//               name="vehicle.model_display"
//               value={selectedVehicle?.model ?? ""}
//               readOnly
//             />
//             <Field
//               label="Vehicle Price"
//               name="vehicle.price_display"
//               value={
//                 selectedVehicle?.price != null
//                   ? selectedVehicle.price.toLocaleString("en-US", {
//                       style: "currency",
//                       currency: "USD",
//                       maximumFractionDigits: 0,
//                     })
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Mileage"
//               name="vehicle.mileage_display"
//               value={
//                 selectedVehicle?.mileage != null
//                   ? selectedVehicle.mileage.toLocaleString("en-US")
//                   : ""
//               }
//               readOnly
//             />
//             <Field
//               label="Down Payment"
//               name="vehicle.down_payment_amount"
//               type="number"
//               min={0}
//               step={1}
//               inputMode="numeric"
//             />
//           </div>
//           <div className="mt-4">
//             <TextAreaField
//               label="Vehicle Interested In / Additional Vehicle Notes"
//               name="vehicle.vehicle_interested_in"
//             />
//           </div>
//           <p className="mt-2 text-xs text-gray-500">
//             Vehicle price, mileage and VIN are shown for reference. Dealer Center's documented
//             selected-inventory XML fields are stock number, model year, manufacturer, model, style
//             and its own ac_vehicle_id if required.
//           </p>
//           {/* Dealer Center accepts one trade-in description and one payoff value. */}
//           <SectionTitle>Trade-In Information</SectionTitle>
//           <button
//             type="button"
//             onClick={() => setShowTradeIn((visible) => !visible)}
//             aria-expanded={showTradeIn}
//             className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
//           >
//             {showTradeIn ? <X className="size-4" /> : <PlusCircle className="size-4" />}
//             {showTradeIn ? "Remove Trade-In" : "Add Trade-In"}
//           </button>
//           {showTradeIn && <TradeInFields />}
//           {/* PRIMARY APPLICANT */}
//           <SectionTitle>Primary Applicant Information</SectionTitle>
//           <h3 className="mb-5 text-xl font-bold text-[#333333]">Contact Information</h3>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="First Name"
//               name="primary.first_name"
//               required
//               maxLength={50}
//               autoComplete="given-name"
//             />
//             <Field
//               label="Middle Name"
//               name="primary.middle_name"
//               maxLength={50}
//               autoComplete="additional-name"
//             />
//             <Field
//               label="Last Name"
//               name="primary.last_name"
//               required
//               maxLength={50}
//               autoComplete="family-name"
//             />
//             <Field
//               label="Social Security Number"
//               name="primary.ssn"
//               inputMode="numeric"
//               maxLength={11}
//               autoComplete="off"
//             />
//             <Field label="Date of Birth" name="primary.dob" type="date" required />
//             <Field
//               label="Email Address"
//               name="primary.email_address"
//               type="email"
//               required
//               maxLength={255}
//               autoComplete="email"
//             />
//             <Field
//               label="Home Phone"
//               name="primary.home_phone"
//               type="tel"
//               inputMode="tel"
//               autoComplete="tel"
//             />
//             <Field label="Mobile Phone" name="primary.mobile_phone" type="tel" inputMode="tel" />
//             <Field label="Other Phone" name="primary.other_phone" type="tel" inputMode="tel" />
//             <Field
//               label="Driver's License Number"
//               name="primary.drivers_license_id_number"
//               maxLength={25}
//             />
//             <StateField label="Driver's License State" name="primary.drivers_license_state" />
//             <Field
//               label="Driver's License Issue Date"
//               name="primary.drivers_license_issue_date"
//               type="date"
//             />
//             <Field
//               label="Driver's License Expiration Date"
//               name="primary.drivers_license_exp_date"
//               type="date"
//             />
//           </div>
//           <SectionTitle>Residence Information</SectionTitle>
//           <AddressFields prefix="primary.current_address" title="Current Address" requiredAddress />
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Years at Current Address"
//               name="primary.years_at_address"
//               type="number"
//               min={0}
//               step={1}
//               required
//             />
//             <Field
//               label="Months at Current Address"
//               name="primary.months_at_address"
//               type="number"
//               min={0}
//               max={11}
//               step={1}
//               required
//             />
//             <SelectField
//               label="Residence Ownership"
//               name="primary.residence_owned_by"
//               options={["Rent", "Own"]}
//               required
//             />
//             <Field
//               label="Landlord / Mortgage Company"
//               name="primary.landlord_mortgage_co_name"
//               maxLength={50}
//             />
//             <Field
//               label="Landlord Phone"
//               name="primary.landlord_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field
//               label="Current Monthly Residence Cost"
//               name="primary.current_residence_monthly_cost"
//               type="number"
//               min={0}
//               step={1}
//             />
//           </div>
//           <div className="mt-6">
//             <button
//               type="button"
//               onClick={() => setShowPreviousAddress((visible) => !visible)}
//               aria-expanded={showPreviousAddress}
//               className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
//             >
//               {showPreviousAddress ? <X className="size-4" /> : <PlusCircle className="size-4" />}
//               {showPreviousAddress ? "Remove Previous Address" : "Add Previous Address"}
//             </button>
//           </div>
//           {showPreviousAddress && (
//             <div className="mt-4 w-full border border-gray-200 bg-white p-5 sm:p-6">
//               <AddressFields prefix="primary.previous_address" title="Previous Address Details" />
//               <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                 <Field label="Years at Previous Address" name="primary.years_at_prev_address" type="number" min={0} step={1} />
//                 <Field label="Months at Previous Address" name="primary.months_at_prev_address" type="number" min={0} max={11} step={1} />
//               </div>
//             </div>
//           )}
//           {/* CURRENT EMPLOYMENT */}
//           <SectionTitle>Employment Information</SectionTitle>
//           <EmploymentFields
//             prefix="primary.current_employment_data"
//             title="Current Employment"
//             includeAddress
//             includeIncomeType
//             useIncomeFrequency
//           />
//           <div className="mt-6">
//             <button
//               type="button"
//               onClick={() => setShowPreviousEmployment((visible) => !visible)}
//               aria-expanded={showPreviousEmployment}
//               className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
//             >
//               {showPreviousEmployment ? <X className="size-4" /> : <PlusCircle className="size-4" />}
//               {showPreviousEmployment ? "Remove Previous Employment" : "Add Previous Employment"}
//             </button>
//           </div>
//           {showPreviousEmployment && (
//             <div className="mt-4 w-full">
//               <EmploymentFields
//                 prefix="primary.previous_employment_data"
//                 title="Previous Employment"
//                 includeAddress
//                 includeStatus={false}
//                 includeWorkPhone={false}
//                 incomeLabel="Previous Monthly Gross Income"
//               />
//             </div>
//           )}
//           {/* OTHER INCOME / BANK / REFERENCE */}
//           <SectionTitle>Additional Financial Information</SectionTitle>
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             <Field
//               label="Other Income Amount"
//               name="primary.other_income_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="Other Income Source" name="primary.other_income_source" maxLength={50} />
//             <Field
//               label="Other Income Phone"
//               name="primary.other_income_phone"
//               type="tel"
//               inputMode="tel"
//             />
//             <Field label="Checking Bank Name" name="primary.checking_bank_name" maxLength={50} />
//             <Field label="Savings Bank Name" name="primary.savings_bank_name" maxLength={50} />
//             <Field
//               label="Direct Deposit Bank Name"
//               name="primary.direct_deposit_bank_name"
//               maxLength={50}
//             />
//           </div>
//           <div className="mt-6 border border-gray-200 p-4 sm:p-5">
//             <h3 className="mb-4 text-lg font-bold text-gray-800">Nearest Living Relative</h3>
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               <Field
//                 label="Relative's Name"
//                 name="primary.nearest_living_relative_name"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's Phone"
//                 name="primary.nearest_living_relative_phone"
//                 type="tel"
//                 inputMode="tel"
//               />
//               <Field
//                 label="Relative's Address"
//                 name="primary.nearest_living_relative_address"
//                 maxLength={50}
//               />
//               <Field
//                 label="Relative's City"
//                 name="primary.nearest_living_relative_city"
//                 maxLength={50}
//               />
//               <StateField label="Relative's State" name="primary.nearest_living_relative_state" />
//               <Field
//                 label="Relative's ZIP Code"
//                 name="primary.nearest_living_relative_zip"
//                 maxLength={10}
//               />
//             </div>
//           </div>
//           {/* DealerCenter Prospect API v2 documents one first_coapplicant_data section. */}
//           <SectionTitle>Co-Applicant</SectionTitle>
//           <div className="flex flex-wrap gap-3">
//             <button
//               type="button"
//               onClick={() => setShowFirstCoApplicant((visible) => !visible)}
//               className="inline-flex items-center gap-2 rounded-sm bg-[#f15a22] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18]"
//             >
//               <PlusCircle className="size-4" />
//               {showFirstCoApplicant ? "Remove Co-Applicant" : "Add Co-Applicant"}
//             </button>
//           </div>
//           {showFirstCoApplicant && (
//             <CoApplicantFields prefix="first_coapplicant" title="Co-Applicant Information" />
//           )}
//           {/* PDF-documented general application comments. */}
//           <SectionTitle>Additional Comments</SectionTitle>
//           <TextAreaField label="Comments" name="comments" rows={4} />
//           {/* AutoEx-only preferences: retained in the form but not mapped to undocumented DealerCenter XML tags. */}
//           <SectionTitle>Additional Financing Preferences</SectionTitle>
//           {/* <p className="mb-4 text-sm text-gray-500">
//             These are retained as AutoEx form information. They are not mapped to Dealer Center XML
//             because the supplied API document does not define corresponding fields.
//           </p> */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <Field
//               label="Desired Loan Amount"
//               name="autoex_preferences.desired_amount"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <SelectField
//               label="Desired Loan Term"
//               name="autoex_preferences.loan_term"
//               options={[
//                 "24 Months",
//                 "36 Months",
//                 "48 Months",
//                 "60 Months",
//                 "72 Months",
//                 "84 Months",
//               ]}
//             />
//             <Field
//               label="Desired Monthly Payment"
//               name="autoex_preferences.desired_monthly_payment"
//               type="number"
//               min={0}
//               step={1}
//             />
//             <Field label="License County (AutoEx only)" name="autoex_preferences.license_county" />
//           </div>
//           <div className="mt-5">
//             <span className={labelClass}>Are you the primary driver for the selected vehicle?</span>
//             <div className="mt-3 flex gap-5 text-sm text-gray-700">
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="Yes" /> Yes
//               </label>
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="autoex_preferences.primary_driver" value="No" /> No
//               </label>
//             </div>
//           </div>
//           {/* CONSENT */}
//           <SectionTitle>Authorization and Consent</SectionTitle>
//           <div className="space-y-4 text-xs leading-6 text-gray-600">
//             <p>
//               I agree that by submitting this application, I authorize this dealership, as well as
//               any potential financing source this dealership presents this application to, to obtain
//               my credit report from any credit reporting agency used to complete an investigation of
//               my credit.
//             </p>
//             <p>
//               By submitting this application, I certify that all information herein is true and
//               complete. I agree I am providing this information to the dealer identified in this
//               application and acknowledge that my information may be shared pursuant to the dealer's
//               privacy policy. I hereby authorize this dealer, and any financial institution engaged
//               as a service provider by this dealer, to retain this application and to check and
//               verify my credit, employment and salary history. By submitting this application, I
//               authorize this dealer and/or financial institutions, as they consider necessary and
//               appropriate, to obtain consumer credit reports on me periodically and to gather
//               employment history in order to determine financing eligibility.
//             </p>
//           </div>
//           <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
//             <input type="checkbox" name="consent.agree_terms" value="true" required />I accept these
//             terms.
//           </label>
//           {submissionMessage && (
//             <div
//               role={submissionStatus === "error" ? "alert" : "status"}
//               aria-live="polite"
//               className={`mt-5 border p-4 text-sm ${
//                 submissionStatus === "success"
//                   ? "border-green-200 bg-green-50 text-green-900"
//                   : submissionStatus === "unknown"
//                     ? "border-amber-200 bg-amber-50 text-amber-900"
//                     : "border-orange-200 bg-orange-50 text-orange-900"
//               }`}
//             >
//               <p>{submissionMessage}</p>
//               {prospectId && (
//                 <p className="mt-2 break-all font-semibold">
//                   Dealer Center Prospect ID: {prospectId}
//                 </p>
//               )}
//             </div>
//           )}
//           <button
//             type="submit"
//             disabled={
//               isSubmitting || submissionStatus === "success" || submissionStatus === "unknown"
//             }
//             className="mt-6 rounded-sm bg-[#f15a22] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSubmitting
//               ? "Submitting Application..."
//               : submissionStatus === "success"
//                 ? "Application Submitted"
//                 : "Submit Application"}
//           </button>
//         </form>
//       </main>
//     </>
//   );
// }
//------------
import { useEffect, useMemo, useState, type FormEvent, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, PlusCircle, X, Search } from "lucide-react";
import { PageTitle } from "@/components/common/PageTitle";
import { inventoryQuery } from "@/lib/inventory.functions";
import type { VehicleSummary } from "@/lib/vehicle-types";
export const Route = createFileRoute("/loan-application")({
  validateSearch: (search: Record<string, unknown>) => ({
    vehicleId: typeof search["vehicleId"] === "string" ? search["vehicleId"] : undefined,
  }),
  component: LoanApplicationPage,
});
const inputClass =
  "mt-1 h-12 w-full min-w-0 rounded-sm border border-gray-300 bg-white px-3 text-base text-gray-800 outline-none transition focus:border-[#f15a22] focus:ring-1 focus:ring-[#f15a22]";
const readonlyClass =
  "mt-1 h-12 w-full min-w-0 rounded-sm border border-gray-300 bg-gray-100 px-3 text-base text-gray-700 outline-none";
const labelClass = "block text-sm text-gray-700";
const sectionHeadingClass = "mb-5 mt-10 text-2xl font-bold text-[#333333]";
const US_STATES = [
  ["AL", "Alabama"],
  ["AK", "Alaska"],
  ["AZ", "Arizona"],
  ["AR", "Arkansas"],
  ["CA", "California"],
  ["CO", "Colorado"],
  ["CT", "Connecticut"],
  ["DE", "Delaware"],
  ["DC", "District of Columbia"],
  ["FL", "Florida"],
  ["GA", "Georgia"],
  ["HI", "Hawaii"],
  ["ID", "Idaho"],
  ["IL", "Illinois"],
  ["IN", "Indiana"],
  ["IA", "Iowa"],
  ["KS", "Kansas"],
  ["KY", "Kentucky"],
  ["LA", "Louisiana"],
  ["ME", "Maine"],
  ["MD", "Maryland"],
  ["MA", "Massachusetts"],
  ["MI", "Michigan"],
  ["MN", "Minnesota"],
  ["MS", "Mississippi"],
  ["MO", "Missouri"],
  ["MT", "Montana"],
  ["NE", "Nebraska"],
  ["NV", "Nevada"],
  ["NH", "New Hampshire"],
  ["NJ", "New Jersey"],
  ["NM", "New Mexico"],
  ["NY", "New York"],
  ["NC", "North Carolina"],
  ["ND", "North Dakota"],
  ["OH", "Ohio"],
  ["OK", "Oklahoma"],
  ["OR", "Oregon"],
  ["PA", "Pennsylvania"],
  ["RI", "Rhode Island"],
  ["SC", "South Carolina"],
  ["SD", "South Dakota"],
  ["TN", "Tennessee"],
  ["TX", "Texas"],
  ["UT", "Utah"],
  ["VT", "Vermont"],
  ["VA", "Virginia"],
  ["WA", "Washington"],
  ["WV", "West Virginia"],
  ["WI", "Wisconsin"],
  ["WY", "Wyoming"],
] as const;
// Values are the exact enum strings documented by DealerCenter's Prospect API.
const EMPLOYMENT_STATUSES: readonly Option[] = [
  { value: "EmployedFullTime", label: "Employed Full Time" },
  { value: "EmployedPartTime", label: "Employed Part Time" },
  { value: "TemporarySeasonal", label: "Temporary / Seasonal" },
  { value: "ActiveMilitary", label: "Active Military" },
  { value: "SSIRetired", label: "SSI / Retired" },
  { value: "SelfEmployed", label: "Self-Employed" },
  { value: "Unemployed", label: "Unemployed" },
  { value: "Other", label: "Other" },
];
const INCOME_TYPES: readonly Option[] = [
  { value: "W2", label: "W-2" },
  { value: "FixedIncome", label: "Fixed Income" },
  { value: "SelfEmployed", label: "Self-Employed" },
  { value: "CashIncome", label: "Cash Income" },
  { value: "TurboPass", label: "TurboPass" },
  { value: "Military", label: "Military" },
  { value: "SelfEmployedBusiness", label: "Self-Employed Business" },
];
type Option = { value: string; label: string };
/** Convert dotted HTML field names (for example primary.first_name) into nested JSON. */
function formDataToNestedObject(formData: FormData): Record<string, unknown> {
  const root: Record<string, unknown> = {};
  for (const [key, rawValue] of formData.entries()) {
    if (typeof rawValue !== "string") continue;
    const parts = key.split(".").filter(Boolean);
    if (parts.length === 0) continue;
    let current = root;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const part = parts[index]!;
      const existing = current[part];
      if (typeof existing !== "object" || existing === null || Array.isArray(existing)) {
        current[part] = {};
      }
      current = current[part] as Record<string, unknown>;
    }
    current[parts[parts.length - 1]!] = rawValue.trim();
  }
  return root;
}
const API_BASE_URL = (
  import.meta.env.DEV
    ? import.meta.env.VITE_API_URL || "http://localhost:5000"
    : "https://shakeela5.sg-host.com"
).replace(/\/+$/, "");
const SUBMISSION_SESSION_KEY = "autoex.loanApplication.lastSubmission";
// Stores only a random submission reference/status and DealerCenter prospect GUID.
// Applicant details, SSN, DOB, and the submitted payload are never stored here.
function saveSubmissionSession(value: {
  submissionId: string;
  status: string;
  prospectId?: string;
}) {
  try {
    sessionStorage.setItem(SUBMISSION_SESSION_KEY, JSON.stringify(value));
  } catch {
    // The in-component submission lock still prevents a double-click if storage is unavailable.
  }
}
function clearSubmissionSession() {
  try {
    sessionStorage.removeItem(SUBMISSION_SESSION_KEY);
  } catch {
    // Ignore storage restrictions; backend idempotency remains authoritative for a reused ID.
  }
}
type FieldProps = {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  value?: string;
  readOnly?: boolean;
  maxLength?: number;
  min?: number;
  step?: number;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
  autoComplete?: string;
};
function SectionTitle({ children }: { children: string }) {
  return <h2 className={sectionHeadingClass}>{children}</h2>;
}
function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
  value,
  readOnly = false,
  maxLength,
  min,
  step,
  inputMode,
  autoComplete,
}: FieldProps) {
  return (
    <label className={labelClass}>
      {label}
      {required ? "*" : ""}
      <input
        className={readOnly ? readonlyClass : inputClass}
        name={name}
        type={type}
        placeholder={placeholder ?? label}
        required={required}
        value={value}
        readOnly={readOnly}
        maxLength={maxLength}
        min={min}
        step={step}
        inputMode={inputMode}
        autoComplete={autoComplete}
      />
    </label>
  );
}
function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[] | readonly Option[];
  required?: boolean;
}) {
  const normalizedOptions: Option[] = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  return (
    <label className={labelClass}>
      {label}
      {required ? "*" : ""}
      <select className={inputClass} name={name} required={required} defaultValue="">
        <option value="" disabled>
          Select {label}
        </option>
        {normalizedOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
function TextAreaField({
  label,
  name,
  rows = 3,
  placeholder,
}: {
  label: string;
  name: string;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className={labelClass}>
      {label}
      <textarea className={inputClass} name={name} rows={rows} placeholder={placeholder ?? label} />
    </label>
  );
}
function StateField({
  label,
  name,
  required = false,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  const options: Option[] = US_STATES.map(([value, stateName]) => ({ value, label: stateName }));
  return <SelectField label={label} name={name} options={options} required={required} />;
}
function AddressFields({
  prefix,
  title,
  requiredAddress = false,
}: {
  prefix: string;
  title: string;
  requiredAddress?: boolean;
}) {
  return (
    <div className="mt-5">
      {title && <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Street Number" name={`${prefix}.street_no`} required={requiredAddress} />
        <Field label="Street Name" name={`${prefix}.street_name`} required={requiredAddress} />
        <Field label="Apartment / Unit" name={`${prefix}.apt_no`} />
        <Field label="City" name={`${prefix}.city`} required={requiredAddress} />
        <StateField label="State" name={`${prefix}.state`} required={requiredAddress} />
        <Field
          label="ZIP Code"
          name={`${prefix}.zip_code`}
          required={requiredAddress}
          maxLength={10}
        />
      </div>
    </div>
  );
}
function EmployerAddressFields({ prefix, title }: { prefix: string; title: string }) {
  return (
    <div className="mt-5">
      <h4 className="mb-3 font-semibold text-gray-800">{title}</h4>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Street Name" name={`${prefix}.street_name`} />
        <Field label="Suite / Unit" name={`${prefix}.suite_no`} />
        <Field label="City" name={`${prefix}.city`} />
        <StateField label="State" name={`${prefix}.state`} />
        <Field label="ZIP Code" name={`${prefix}.zip_code`} maxLength={10} />
      </div>
    </div>
  );
}
function EmploymentFields({
  prefix,
  title,
  includeAddress = false,
  includeStatus = true,
  includeWorkPhone = true,
  includeIncomeType = false,
  useIncomeFrequency = false,
  incomeLabel = "Monthly Gross Income",
  unboxed = false,
}: {
  prefix: string;
  title: string;
  includeAddress?: boolean;
  includeStatus?: boolean;
  includeWorkPhone?: boolean;
  includeIncomeType?: boolean;
  useIncomeFrequency?: boolean;
  incomeLabel?: string;
  unboxed?: boolean;
}) {
  return (
    <div className={unboxed ? "mt-6 w-full" : "mt-6 w-full"}>
      {unboxed ? (
        <SectionTitle>{title}</SectionTitle>
      ) : (
        <h3 className="mb-4 text-lg font-bold text-gray-800">{title}</h3>
      )}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {includeStatus && (
          <SelectField
            label="Employment Status"
            name={`${prefix}.employment_status`}
            options={EMPLOYMENT_STATUSES}
          />
        )}
        <Field label="Employer Name" name={`${prefix}.employed_by`} maxLength={50} />
        {includeIncomeType && (
          <SelectField label="Income Type" name={`${prefix}.income_type`} options={INCOME_TYPES} />
        )}
        {includeWorkPhone && (
          <Field
            label="Work Phone"
            name={`${prefix}.work_phone`}
            type="tel"
            inputMode="tel"
            maxLength={50}
          />
        )}
        <Field
          label="Years Employed"
          name={`${prefix}.years_employed`}
          type="number"
          min={0}
          step={1}
        />
        <Field
          label="Months Employed"
          name={`${prefix}.months_employed`}
          type="number"
          min={0}
          max={11}
          step={1}
        />
        <Field label="Job Title" name={`${prefix}.job_title`} maxLength={50} />
        {useIncomeFrequency ? (
          <>
            <Field
              label="Gross Income Amount"
              name={`${prefix}.gross_income_amount`}
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
            />
            <SelectField
              label="Income Interval"
              name={`${prefix}.income_interval`}
              options={["Weekly", "Biweekly", "Monthly", "Yearly"]}
            />
          </>
        ) : (
          <Field
            label={incomeLabel}
            name={`${prefix}.monthly_gross`}
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
          />
        )}
        <Field label="Supervisor Name" name={`${prefix}.supervisor_name`} maxLength={50} />
        <Field
          label="Supervisor Phone"
          name={`${prefix}.supervisor_phone`}
          type="tel"
          inputMode="tel"
          maxLength={10}
        />
      </div>
      {includeAddress && (
        <EmployerAddressFields prefix={`${prefix}.emp_address`} title="Employer Address" />
      )}
    </div>
  );
}
function CoApplicantFields({ prefix, title }: { prefix: string; title: string }) {
  return (
    <section className="mt-6 w-full">
      <h3 className="mb-4 text-xl font-bold text-gray-800">{title}</h3>
      <p className="mb-4 text-sm text-gray-500">
        Complete this section when another person is applying jointly. Leave it empty when there is
        no co-buyer.
      </p>
      <h4 className="mb-3 font-semibold text-gray-800">Contact Information</h4>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="First Name" name={`${prefix}.first_name`} maxLength={50} />
        <Field label="Middle Name" name={`${prefix}.middle_name`} maxLength={50} />
        <Field label="Last Name" name={`${prefix}.last_name`} maxLength={50} />
        <Field
          label="Social Security Number"
          name={`${prefix}.ssn`}
          inputMode="numeric"
          maxLength={11}
          autoComplete="off"
        />
        <Field label="Date of Birth" name={`${prefix}.dob`} type="date" />
        <Field
          label="Email Address"
          name={`${prefix}.email_address`}
          type="email"
          maxLength={255}
        />
        <Field label="Home Phone" name={`${prefix}.home_phone`} type="tel" inputMode="tel" />
        <Field label="Mobile Phone" name={`${prefix}.mobile_phone`} type="tel" inputMode="tel" />
        <Field label="Other Phone" name={`${prefix}.other_phone`} type="tel" inputMode="tel" />
        <Field
          label="Driver's License Number"
          name={`${prefix}.drivers_license_id_number`}
          maxLength={25}
        />
        <StateField label="Driver's License State" name={`${prefix}.drivers_license_state`} />
        <Field
          label="Driver's License Issue Date"
          name={`${prefix}.drivers_license_issue_date`}
          type="date"
        />
        <Field
          label="Driver's License Expiration Date"
          name={`${prefix}.drivers_license_exp_date`}
          type="date"
        />
      </div>
      <AddressFields prefix={`${prefix}.current_address`} title="Current Address" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field
          label="Years at Current Address"
          name={`${prefix}.years_at_address`}
          type="number"
          min={0}
          step={1}
        />
        <Field
          label="Months at Current Address"
          name={`${prefix}.months_at_address`}
          type="number"
          min={0}
          max={11}
          step={1}
        />
        <SelectField
          label="Residence Ownership"
          name={`${prefix}.residence_owned_by`}
          options={["Rent", "Own"]}
        />
        <Field
          label="Monthly Residence Cost"
          name={`${prefix}.current_residence_monthly_cost`}
          type="number"
          min={0}
          step={1}
        />
      </div>
      <EmploymentFields
        prefix={`${prefix}.current_employment_data`}
        title="Current Employment"
        includeIncomeType
      />
    </section>
  );
}
function TradeInFields() {
  return (
    <div className="mt-6 w-full">
      <SectionTitle>Trade-In Information</SectionTitle>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="VIN" name="tradeIn.vin" placeholder="VIN" maxLength={17} />
        <Field
          label="Year"
          name="tradeIn.year"
          placeholder="Year"
          type="number"
          min={1900}
          max={2100}
          step={1}
        />
        <Field label="Make" name="tradeIn.make" placeholder="Make" />
        <Field label="Model" name="tradeIn.model" placeholder="Model" />
        <Field
          label="Mileage"
          name="tradeIn.mileage"
          placeholder="Mileage"
          type="number"
          min={0}
          step={1}
          inputMode="numeric"
        />
        <Field
          label="Outstanding Trade-In Payoff"
          name="vehicle.trade_in_payoff"
          type="number"
          min={0}
          step={1}
          inputMode="numeric"
        />
      </div>
    </div>
  );
}

function LoanApplicationPage() {
  const { vehicleId } = Route.useSearch();
  const { data: vehicles } = useSuspenseQuery(inventoryQuery());
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [vehicleSearch, setVehicleSearch] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleSummary | null>(null);
  const [showFirstCoApplicant, setShowFirstCoApplicant] = useState(false);
  const [showTradeIn, setShowTradeIn] = useState(false);
  const [showPreviousAddress, setShowPreviousAddress] = useState(false);
  const [showPreviousEmployment, setShowPreviousEmployment] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error" | "unknown"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [prospectId, setProspectId] = useState("");
  const submitLock = useRef(false);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SUBMISSION_SESSION_KEY);
      if (!saved) return;
      const previous = JSON.parse(saved) as { status?: string; prospectId?: string };
      if (previous.status === "SUCCESS" && previous.prospectId) {
        setSubmissionStatus("success");
        setProspectId(previous.prospectId);
        setSubmissionMessage(
          "This application was already submitted successfully in this browser session.",
        );
        submitLock.current = true;
      } else if (previous.status === "SUBMITTING" || previous.status === "UNKNOWN") {
        setSubmissionStatus("unknown");
        setSubmissionMessage(
          "A previous submission may have reached Dealer Center, but its response was not confirmed. Contact AutoEx staff before submitting again.",
        );
        submitLock.current = true;
      }
    } catch {
      clearSubmissionSession();
    }
  }, []);
  useEffect(() => {
    if (!vehicleId) return;
    const vehicle = vehicles.find((item) => String(item.id) === String(vehicleId));
    if (vehicle) setSelectedVehicle(vehicle);
  }, [vehicleId, vehicles]);
  const filteredVehicles = useMemo(() => {
    const normalize = (value: unknown) =>
      String(value ?? "")
        .toLowerCase()
        .replace(/[\s-]+/g, "");
    const query = normalize(vehicleSearch);
    if (!query) return vehicles;
    return vehicles.filter((vehicle) =>
      [vehicle.year, vehicle.make, vehicle.model, vehicle.trim, vehicle.stock, vehicle.vin].some(
        (field) => normalize(field).includes(query),
      ),
    );
  }, [vehicles, vehicleSearch]);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionMessage("");
    setProspectId("");
    if (
      submitLock.current ||
      isSubmitting ||
      submissionStatus === "success" ||
      submissionStatus === "unknown"
    )
      return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!selectedVehicle) {
      setVehicleDropdownOpen(true);
      setSubmissionStatus("error");
      setSubmissionMessage("Please select a vehicle before submitting.");
      return;
    }
    if (!selectedVehicle.stock) {
      setSubmissionStatus("error");
      setSubmissionMessage(
        "The selected vehicle is missing its stock number. Please contact AutoEx.",
      );
      return;
    }
    const formData = new FormData(form);
    const phoneValues = [
      formData.get("primary.home_phone"),
      formData.get("primary.mobile_phone"),
      formData.get("primary.other_phone"),
    ];
    if (!phoneValues.some((value) => typeof value === "string" && value.trim())) {
      setSubmissionStatus("error");
      setSubmissionMessage("Enter at least one home, mobile or other phone number.");
      return;
    }
    // Never send the AutoEx database ID as Dealer Center's ac_vehicle_id.
    // The backend reloads the selected vehicle from PostgreSQL using its VIN.
    const payload = formDataToNestedObject(formData);
    // Keep the documented DealerCenter payload shape: the UI's structured trade-in
    // fields are combined into the single vehicle.trade_in_description field.
    const tradeIn = payload["tradeIn"] as Record<string, unknown> | undefined;
    if (tradeIn) {
      const tradeInParts = [
        tradeIn["year"],
        tradeIn["make"],
        tradeIn["model"],
        tradeIn["vin"] ? `VIN: ${String(tradeIn["vin"])}` : "",
        tradeIn["mileage"] !== undefined && tradeIn["mileage"] !== ""
          ? `${String(tradeIn["mileage"])} miles`
          : "",
      ]
        .map((value) => String(value ?? "").trim())
        .filter(Boolean);
      const vehiclePayload = payload["vehicle"] as Record<string, unknown>;
      vehiclePayload["trade_in_description"] = tradeInParts.join(" ");
      delete payload["tradeIn"];
    }
    const submissionId = crypto.randomUUID();
    payload["submissionId"] = submissionId;
    submitLock.current = true;
    saveSubmissionSession({ submissionId, status: "SUBMITTING" });
    setIsSubmitting(true);
    setSubmissionStatus("idle");
    try {
      const response = await fetch(`${API_BASE_URL}/api/loan-application`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        credentials: "omit",
      });
      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        prospectId?: string;
        submissionId?: string;
        code?: string;
        message?: string;
      } | null;
      if (!response.ok || !result?.success) {
        const isUnknown =
          result?.code === "SUBMISSION_UNKNOWN" || result?.code === "SUBMISSION_IN_PROGRESS";
        setSubmissionStatus(isUnknown ? "unknown" : "error");
        if (isUnknown) {
          saveSubmissionSession({ submissionId, status: "UNKNOWN" });
        } else {
          clearSubmissionSession();
          submitLock.current = false;
        }
        setSubmissionMessage(
          result?.message ||
            (isUnknown
              ? "Dealer Center's response could not be confirmed. Do not submit again until AutoEx staff verifies the application status."
              : "The application could not be submitted. Check the information and try again."),
        );
        return;
      }
      if (!result.prospectId) {
        setSubmissionStatus("unknown");
        saveSubmissionSession({ submissionId, status: "UNKNOWN" });
        setSubmissionMessage(
          "Dealer Center responded, but AutoEx could not verify the prospect ID. Do not submit again until the application is checked.",
        );
        return;
      }
      setProspectId(result.prospectId);
      saveSubmissionSession({ submissionId, status: "SUCCESS", prospectId: result.prospectId });
      setSubmissionStatus("success");
      setSubmissionMessage("Your application was successfully submitted to Dealer Center.");
    } catch {
      // A browser/network failure does not prove that the upstream POST failed.
      // Prevent an immediate duplicate submission until the backend status is checked.
      setSubmissionStatus("unknown");
      saveSubmissionSession({ submissionId, status: "UNKNOWN" });
      setSubmissionMessage(
        "We could not confirm the submission response. Do not submit again yet. Please contact AutoEx so the Dealer Center prospect can be checked first.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <>
      <PageTitle title="Auto Loan Financing in Irving, TX" />
      {/* <main className="mx-auto w-[92%] max-w-none px-0 py-10 sm:py-14"> */}
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 xl:px-10">
        <form onSubmit={handleSubmit}>
          {/* VEHICLE: Dealer Center selected_from_inventory fields */}
          <h2 className="mb-4 text-3xl font-bold text-gray-800">Vehicle Information</h2>
          <div className="relative">
            <button
              type="button"
              onClick={() => setVehicleDropdownOpen((open) => !open)}
              className="flex h-16 min-h-16 w-full items-center justify-between border border-gray-200 bg-white px-4 text-left text-base text-gray-700 transition hover:border-[#f15a22]"
              aria-expanded={vehicleDropdownOpen}
            >
              <span>
                {selectedVehicle
                  ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
                  : "Select a Vehicle to Finance"}
              </span>
              {vehicleDropdownOpen ? (
                <ChevronUp className="size-4" />
              ) : (
                <ChevronDown className="size-4" />
              )}
            </button>
            {vehicleDropdownOpen && (
              <div className="absolute z-30 mt-1 max-h-[420px] w-full overflow-hidden border border-gray-200 bg-white shadow-xl">
                <div className="sticky top-0 border-b bg-white p-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="search"
                      value={vehicleSearch}
                      onChange={(event) => setVehicleSearch(event.target.value)}
                      placeholder="Search by make, model, trim, stock or VIN..."
                      className="w-full border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#f15a22]"
                    />
                  </div>
                </div>
                <div className="max-h-[340px] overflow-y-auto">
                  {filteredVehicles.length === 0 ? (
                    <p className="p-5 text-center text-sm text-gray-500">No vehicles found.</p>
                  ) : (
                    filteredVehicles.map((vehicle) => (
                      <button
                        type="button"
                        key={vehicle.id}
                        onClick={() => {
                          setSelectedVehicle(vehicle);
                          setVehicleDropdownOpen(false);
                          setVehicleSearch("");
                        }}
                        className="flex w-full items-center gap-3 border-b border-gray-100 p-3 text-left transition hover:bg-orange-50"
                      >
                        <img
                          src={vehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
                          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                          className="size-16 shrink-0 rounded-sm border border-gray-200 object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-gray-800">
                            {vehicle.year} {vehicle.make} {vehicle.model}
                          </span>
                          <span className="block text-xs text-gray-500">
                            {vehicle.trim || vehicle.bodyType || "Vehicle"}
                          </span>
                          <span className="mt-1 block text-xs text-gray-600">
                            <strong className="text-[#f15a22]">
                              {vehicle.price != null
                                ? vehicle.price.toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD",
                                    maximumFractionDigits: 0,
                                  })
                                : "Price unavailable"}
                            </strong>
                            {vehicle.mileage != null
                              ? `  /  ${vehicle.mileage.toLocaleString("en-US")} miles`
                              : ""}
                          </span>
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
          {selectedVehicle && (
            <div className="mt-4 flex items-center gap-4 border border-gray-200 p-4">
              <img
                src={selectedVehicle.photos?.[0] || "/images/vehicle-placeholder.png"}
                alt={`${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`}
                className="size-20 shrink-0 rounded-sm object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-800">
                  {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedVehicle.trim || selectedVehicle.bodyType || ""}
                </p>
                <p className="mt-1 text-sm">
                  <strong className="text-[#f15a22]">
                    {selectedVehicle.price != null
                      ? selectedVehicle.price.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                          maximumFractionDigits: 0,
                        })
                      : "Price unavailable"}
                  </strong>
                  {selectedVehicle.mileage != null
                    ? `  /  ${selectedVehicle.mileage.toLocaleString("en-US")} miles`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                aria-label="Remove selected vehicle"
                className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600"
              >
                <X className="size-4" />
              </button>
            </div>
          )}
          {/* Do not send AutoEx's local vehicle ID as Dealer Center ac_vehicle_id. */}
          {selectedVehicle && (
            <input
              type="hidden"
              name="vehicle.selected_from_inventory.stock_number"
              value={selectedVehicle.stock || ""}
            />
          )}
          {selectedVehicle && (
            <input
              type="hidden"
              name="vehicle.selected_from_inventory.model_year"
              value={String(selectedVehicle.year)}
            />
          )}
          {selectedVehicle && (
            <input
              type="hidden"
              name="vehicle.selected_from_inventory.manufacturer"
              value={selectedVehicle.make}
            />
          )}
          {selectedVehicle && (
            <input
              type="hidden"
              name="vehicle.selected_from_inventory.model"
              value={selectedVehicle.model}
            />
          )}
          {selectedVehicle && (
            <input
              type="hidden"
              name="vehicle.selected_from_inventory.style"
              value={selectedVehicle.trim || selectedVehicle.bodyType || ""}
            />
          )}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="VIN" name="vehicle.vin" value={selectedVehicle?.vin ?? ""} readOnly />
            <Field
              label="Year"
              name="vehicle.year_display"
              value={selectedVehicle ? String(selectedVehicle.year) : ""}
              readOnly
            />
            <Field
              label="Make"
              name="vehicle.make_display"
              value={selectedVehicle?.make ?? ""}
              readOnly
            />
            <Field
              label="Model"
              name="vehicle.model_display"
              value={selectedVehicle?.model ?? ""}
              readOnly
            />
            <Field
              label="Vehicle Price"
              name="vehicle.price_display"
              value={
                selectedVehicle?.price != null
                  ? selectedVehicle.price.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    })
                  : ""
              }
              readOnly
            />
            <Field
              label="Mileage"
              name="vehicle.mileage_display"
              value={
                selectedVehicle?.mileage != null
                  ? selectedVehicle.mileage.toLocaleString("en-US")
                  : ""
              }
              readOnly
            />
            {/* <Field
              label="Down Payment"
              name="vehicle.down_payment_amount"
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
            /> */}
          </div>
          {/* <div className="mt-4">
            <TextAreaField
              label="Vehicle Interested In / Additional Vehicle Notes"
              name="vehicle.vehicle_interested_in"
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Vehicle price, mileage and VIN are shown for reference. Dealer Center's documented
            selected-inventory XML fields are stock number, model year, manufacturer, model, style
            and its own ac_vehicle_id if required.
          </p> */}
          {/* Dealer Center accepts one trade-in description and one payoff value. */}
          <button
            type="button"
            onClick={() => setShowTradeIn((visible) => !visible)}
            aria-expanded={showTradeIn}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
          >
            {showTradeIn ? <X className="size-4" /> : <PlusCircle className="size-4" />}
            {showTradeIn ? "Remove Trade-In" : "Add Trade-In"}
          </button>
          {showTradeIn && <TradeInFields />}
          {/* PRIMARY APPLICANT */}
          {/* <SectionTitle>Personal Information</SectionTitle> */}
          <h2 className="mt-12  mb-4 text-3xl font-bold text-gray-800">Personal Information</h2>
          <h3 className="mt-12 mb-5 text-2xl font-bold text-[#333333]">Contact Information</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field
              label="First Name"
              name="primary.first_name"
              required
              maxLength={50}
              autoComplete="given-name"
            />
            <Field
              label="Middle Name"
              name="primary.middle_name"
              maxLength={50}
              autoComplete="additional-name"
            />
            <Field
              label="Last Name"
              name="primary.last_name"
              required
              maxLength={50}
              autoComplete="family-name"
            />
            <Field
              label="Social Security Number"
              name="primary.ssn"
              inputMode="numeric"
              maxLength={11}
              autoComplete="off"
            />
            <Field label="Date of Birth" name="primary.dob" type="date" required />
            <Field
              label="Email Address"
              name="primary.email_address"
              type="email"
              required
              maxLength={255}
              autoComplete="email"
            />
            <Field
              label="Home Phone"
              name="primary.home_phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
            />
            <Field label="Mobile Phone" name="primary.mobile_phone" type="tel" inputMode="tel" />
            <Field label="Other Phone" name="primary.other_phone" type="tel" inputMode="tel" />
            <Field
              label="Driver's License Number"
              name="primary.drivers_license_id_number"
              maxLength={25}
            />
            <StateField label="Driver's License State" name="primary.drivers_license_state" />
            <Field
              label="Driver's License Issue Date"
              name="primary.drivers_license_issue_date"
              type="date"
            />
            <Field
              label="Driver's License Expiration Date"
              name="primary.drivers_license_exp_date"
              type="date"
            />
          </div>
          {/* <SectionTitle>Address Information</SectionTitle> */}

          <h3 className="mt-14 mb-5 text-2xl font-bold text-[#333333]">Address Information</h3>
          {/* <AddressFields prefix="primary.current_address" title="Current Address" requiredAddress /> */}
          <AddressFields prefix="primary.current_address" title="" requiredAddress />
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field
              label="Years at Current Address"
              name="primary.years_at_address"
              type="number"
              min={0}
              step={1}
              required
            />
            <Field
              label="Months at Current Address"
              name="primary.months_at_address"
              type="number"
              min={0}
              max={11}
              step={1}
              required
            />
            <SelectField
              label="Residence Ownership"
              name="primary.residence_owned_by"
              options={["Rent", "Own"]}
              required
            />
            <Field
              label="Landlord / Mortgage Company"
              name="primary.landlord_mortgage_co_name"
              maxLength={50}
            />
            <Field
              label="Landlord Phone"
              name="primary.landlord_phone"
              type="tel"
              inputMode="tel"
            />
            <Field
              label="Current Monthly Residence Cost"
              name="primary.current_residence_monthly_cost"
              type="number"
              min={0}
              step={1}
            />
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowPreviousAddress((visible) => !visible)}
              aria-expanded={showPreviousAddress}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
            >
              {showPreviousAddress ? <X className="size-4" /> : <PlusCircle className="size-4" />}
              {showPreviousAddress ? "Remove Previous Address" : "Add Previous Address"}
            </button>
          </div>
          {showPreviousAddress && (
            <div className="mt-6 w-full">
              <SectionTitle>Previous Address</SectionTitle>
              <AddressFields prefix="primary.previous_address" title="" />
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Field
                  label="Years at Previous Address"
                  name="primary.years_at_prev_address"
                  type="number"
                  min={0}
                  step={1}
                />
                <Field
                  label="Months at Previous Address"
                  name="primary.months_at_prev_address"
                  type="number"
                  min={0}
                  max={11}
                  step={1}
                />
              </div>
            </div>
          )}
          {/* CURRENT EMPLOYMENT */}
          {/* <SectionTitle>Employment Information</SectionTitle> */}

          <h3 className="mt-14 mb-5 text-2xl font-bold text-[#333333]">Employment</h3>
          {/* <EmploymentFields
            prefix="primary.current_employment_data"
            title="Current Employment"
            includeAddress
            includeIncomeType
            useIncomeFrequency
          /> */}
          <EmploymentFields
            prefix="primary.current_employment_data"
            title=""
            includeAddress
            includeIncomeType
            useIncomeFrequency
          />
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowPreviousEmployment((visible) => !visible)}
              aria-expanded={showPreviousEmployment}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f15a22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d94b18] focus:outline-none focus:ring-2 focus:ring-[#f15a22] focus:ring-offset-2"
            >
              {showPreviousEmployment ? (
                <X className="size-4" />
              ) : (
                <PlusCircle className="size-4" />
              )}
              {showPreviousEmployment ? "Remove Previous Employment" : "Add Previous Employment"}
            </button>
          </div>
          {showPreviousEmployment && (
            <EmploymentFields
              prefix="primary.previous_employment_data"
              title="Previous Employment"
              includeAddress
              includeStatus={false}
              includeWorkPhone={false}
              incomeLabel="Previous Monthly Gross Income"
              unboxed
            />
          )}
          {/* OTHER INCOME / BANK / REFERENCE */}
          {/* <SectionTitle>Additional Financial Information</SectionTitle>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field
              label="Other Income Amount"
              name="primary.other_income_amount"
              type="number"
              min={0}
              step={1}
            />
            <Field label="Other Income Source" name="primary.other_income_source" maxLength={50} />
            <Field
              label="Other Income Phone"
              name="primary.other_income_phone"
              type="tel"
              inputMode="tel"
            />
            <Field label="Checking Bank Name" name="primary.checking_bank_name" maxLength={50} />
            <Field label="Savings Bank Name" name="primary.savings_bank_name" maxLength={50} />
            <Field
              label="Direct Deposit Bank Name"
              name="primary.direct_deposit_bank_name"
              maxLength={50}
            />
          </div>
          <div className="mt-6 border border-gray-200 p-4 sm:p-5">
            <h3 className="mb-4 text-lg font-bold text-gray-800">Nearest Living Relative</h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field
                label="Relative's Name"
                name="primary.nearest_living_relative_name"
                maxLength={50}
              />
              <Field
                label="Relative's Phone"
                name="primary.nearest_living_relative_phone"
                type="tel"
                inputMode="tel"
              />
              <Field
                label="Relative's Address"
                name="primary.nearest_living_relative_address"
                maxLength={50}
              />
              <Field
                label="Relative's City"
                name="primary.nearest_living_relative_city"
                maxLength={50}
              />
              <StateField label="Relative's State" name="primary.nearest_living_relative_state" />
              <Field
                label="Relative's ZIP Code"
                name="primary.nearest_living_relative_zip"
                maxLength={10}
              />
            </div>
          </div> */}
          {/* DealerCenter Prospect API v2 documents one first_coapplicant_data section. */}
          {/* i have change co-applicant to co buyer just the hard coded words           */}
          {/* <SectionTitle>Co-Buyer</SectionTitle> */}
          <h3 className="mt-14 mb-5 text-2xl font-bold text-[#333333]">Co-Buyer</h3>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowFirstCoApplicant((visible) => !visible)}
              className="inline-flex items-center gap-2 rounded-sm bg-[#f15a22] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18]"
            >
              <PlusCircle className="size-4" />
              {showFirstCoApplicant ? "Remove Co-Buyer" : "Add Co-Buyer"}
            </button>
          </div>
          {showFirstCoApplicant && (
            <CoApplicantFields prefix="first_coapplicant" title="Co-Buyer Information" />
          )}
          {/* PDF-documented general application comments. */}
          {/* <SectionTitle>Additional Comments</SectionTitle>
          <TextAreaField label="Comments" name="comments" rows={4} /> */}
          {/* AutoEx-only preferences: retained in the form but not mapped to undocumented DealerCenter XML tags. */}
          {/* <SectionTitle>Desired Lending Terms</SectionTitle> */}
          <h3 className="mt-14 mb-5 text-2xl font-bold text-[#333333]">Desired Lending Terms</h3>
          {/* <p className="mb-4 text-sm text-gray-500">
            These are retained as AutoEx form information. They are not mapped to Dealer Center XML
            because the supplied API document does not define corresponding fields.
          </p> */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Desired Loan Amount"
              name="autoex_preferences.desired_amount"
              type="number"
              min={0}
              step={1}
            />
            <SelectField
              label="Desired Loan Term"
              name="autoex_preferences.loan_term"
              options={[
                "24 Months",
                "36 Months",
                "48 Months",
                "60 Months",
                "72 Months",
                "84 Months",
              ]}
            />
            <Field
              label="Desired Monthly Payment"
              name="autoex_preferences.desired_monthly_payment"
              type="number"
              min={0}
              step={1}
            />
            <Field label="License County (AutoEx only)" name="autoex_preferences.license_county" />
          </div>
          {/* <div className="mt-5">
            <span className={labelClass}>Are you the primary driver for the selected vehicle?</span>
            <div className="mt-3 flex gap-5 text-sm text-gray-700">
              <label className="flex items-center gap-2">
                <input type="radio" name="autoex_preferences.primary_driver" value="Yes" /> Yes
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="autoex_preferences.primary_driver" value="No" /> No
              </label>
            </div>
          </div> */}
          {/* CONSENT */}
          {/* <SectionTitle>Authorization and Consent</SectionTitle> */}
          <h3 className="mt-14 mb-5 text-2xl font-bold text-[#333333]">
            Authorization and Consent
          </h3>
          <div className="space-y-4 text-base leading-6 text-gray-600">
            <p>
              I agree that by submitting this application, I authorize this dealership, as well as
              any potential financing source this dealership presents this application to, to obtain
              my credit report from any credit reporting agency used to complete an investigation of
              my credit.
            </p>
            <p>
              By submitting this application, I certify that all information herein is true and
              complete. I agree I am providing this information to the dealer identified in this
              application and acknowledge that my information may be shared pursuant to the dealer's
              privacy policy. I hereby authorize this dealer, and any financial institution engaged
              as a service provider by this dealer, to retain this application and to check and
              verify my credit, employment and salary history. By submitting this application, I
              authorize this dealer and/or financial institutions, as they consider necessary and
              appropriate, to obtain consumer credit reports on me periodically and to gather
              employment history in order to determine financing eligibility.
            </p>
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" name="consent.agree_terms" value="true" required />I accept all
            these terms above.
          </label>
          {submissionMessage && (
            <div
              role={submissionStatus === "error" ? "alert" : "status"}
              aria-live="polite"
              className={`mt-5 border p-4 text-sm ${
                submissionStatus === "success"
                  ? "border-green-200 bg-green-50 text-green-900"
                  : submissionStatus === "unknown"
                    ? "border-amber-200 bg-amber-50 text-amber-900"
                    : "border-orange-200 bg-orange-50 text-orange-900"
              }`}
            >
              <p>{submissionMessage}</p>
              {prospectId && (
                <p className="mt-2 break-all font-semibold">
                  Dealer Center Prospect ID: {prospectId}
                </p>
              )}
            </div>
          )}
          <button
            type="submit"
            disabled={
              isSubmitting || submissionStatus === "success" || submissionStatus === "unknown"
            }
            className="mt-6 rounded-sm bg-[#f15a22] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d94b18] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Submitting Application..."
              : submissionStatus === "success"
                ? "Application Submitted"
                : "Submit Application"}
          </button>
        </form>
      </main>
    </>
  );
}
