export type ServiceRequestDraft = {
  service: string;
  problem: string;
  area: string;
  urgency: "Flexible" | "Soon" | "Today";
  accessNotes: string;
};
export function prepareServiceRequest(input: ServiceRequestDraft) {
  const service = input.service.trim(),
    problem = input.problem.trim(),
    area = input.area.trim(),
    access = input.accessNotes.trim();
  if (!service || !area || problem.length < 10)
    throw new Error(
      "Select a service, add your area and describe the issue in at least 10 characters.",
    );
  return [
    `Service: ${service}`,
    `Issue: ${problem}`,
    `Area: ${area}`,
    `Timing: ${input.urgency}`,
    ...(access ? [`Access notes: ${access}`] : []),
  ].join("\n");
}
