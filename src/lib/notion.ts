import { env } from "@/lib/env";

type LeadProps = {
  name: string;
  email: string;
  company?: string;
  role?: string;
  vertical?: string;
  source?: string;
  utm?: Record<string, string | undefined>;
  notes?: string;
  stage?: "lead" | "audit_buyer" | "member" | "client";
};

export async function pushLeadToNotion(lead: LeadProps): Promise<void> {
  if (!env.notion.apiKey || !env.notion.leadsDatabaseId) return;

  const props: Record<string, unknown> = {
    Name: { title: [{ text: { content: lead.name } }] },
    Email: { email: lead.email },
    Stage: { select: { name: lead.stage ?? "lead" } },
  };

  if (lead.company) props.Company = { rich_text: [{ text: { content: lead.company } }] };
  if (lead.role) props.Role = { rich_text: [{ text: { content: lead.role } }] };
  if (lead.vertical) props.Vertical = { select: { name: lead.vertical } };
  if (lead.source) props.Source = { rich_text: [{ text: { content: lead.source } }] };
  if (lead.utm?.utm_source) props["UTM Source"] = { rich_text: [{ text: { content: lead.utm.utm_source } }] };
  if (lead.utm?.utm_campaign) props["UTM Campaign"] = { rich_text: [{ text: { content: lead.utm.utm_campaign } }] };
  if (lead.notes) props.Notes = { rich_text: [{ text: { content: lead.notes.slice(0, 1900) } }] };

  try {
    await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.notion.apiKey}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        parent: { database_id: env.notion.leadsDatabaseId },
        properties: props,
      }),
    });
  } catch (err) {
    console.error("Notion push failed", err);
  }
}
