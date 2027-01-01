import { projectId, publicAnonKey } from "./supabase/info";
export interface ActivityRecord {
  id: string;
  titleEn: string;
  titleAr: string;
  titleCkb: string;
  titleKu: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionCkb: string;
  descriptionKu: string;
  contentEn: string;
  contentAr: string;
  contentCkb: string;
  contentKu: string;
  category: string;
  date: string;
  imageUrl?: string;
  image?: string;
  createdAt: string;
}

const endpoint = `https://${projectId}.supabase.co/functions/v1/make-server-0b964844/activities`;

let activitiesRequest: Promise<ActivityRecord[]> | null = null;

async function requestActivities(): Promise<ActivityRecord[]> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Bearer ${publicAnonKey}`,
      },
      signal: controller.signal,
    });

    if (!response.ok) throw new Error(`Failed to load activities (${response.status})`);

    const data = await response.json();
    if (!Array.isArray(data.activities)) throw new Error("Unexpected activities response");
    return data.activities;
  } finally {
    window.clearTimeout(timeout);
  }
}

/** Rejects when the backend is unreachable; callers show an "unavailable" message. */
export function getActivities(): Promise<ActivityRecord[]> {
  if (!activitiesRequest) {
    activitiesRequest = requestActivities().catch((error) => {
      activitiesRequest = null; // let the next page visit retry
      throw error;
    });
  }

  return activitiesRequest;
}

export async function getActivity(id: string | undefined) {
  const activities = await getActivities();
  return activities.find((activity) => String(activity.id) === String(id)) ?? null;
}
