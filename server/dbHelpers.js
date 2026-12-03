import { INITIAL_PROFILE } from './seedData.js';

export function nowIso() {
  return new Date().toISOString();
}

export function safeParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function slugify(value) {
  const base = String(value || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `project-${Date.now()}`;
}

export function mapProject(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    summary: row.summary,
    category: row.category,
    status: row.status,
    featured: Boolean(row.featured),
    sortOrder: row.sort_order,
    techStack: safeParse(row.tech_stack, []),
    metrics: safeParse(row.metrics, []),
    overview: safeParse(row.overview, {}),
    architecture: safeParse(row.architecture, {}),
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapEvent(row) {
  return {
    id: row.id,
    title: row.title,
    date: row.date,
    tag: row.tag,
    description: row.description,
    link: row.link,
    status: row.status,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

export function mergeProfileData(rawData, updatedAt) {
  const parsed = rawData ? safeParse(rawData, {}) : {};
  const merged = {
    ...INITIAL_PROFILE,
    ...parsed,
    dsWorkspace: {
      ...INITIAL_PROFILE.dsWorkspace,
      ...(parsed.dsWorkspace || {}),
      entries: Array.isArray(parsed.dsWorkspace?.entries) ? parsed.dsWorkspace.entries : [],
    },
    updatedAt: updatedAt ?? nowIso(),
  };
  delete merged.dsTrack;
  return merged;
}

export function migrateLegacyProfileIfNeeded(rawData) {
  const parsed = safeParse(rawData, {});
  if (!parsed.dsTrack || parsed.dsWorkspace) return null;

  const cleanedSkills = Array.isArray(parsed.skills)
    ? parsed.skills.filter(
        (s) => s.name !== 'Python & Pandas' && s.name !== 'EDA & ML Foundations'
      )
    : INITIAL_PROFILE.skills;

  const migrated = {
    ...parsed,
    roleTitle:
      parsed.roleTitle === 'Full-Stack Engineer → Data Science Track'
        ? INITIAL_PROFILE.roleTitle
        : parsed.roleTitle,
    taglineRecruiter: INITIAL_PROFILE.taglineRecruiter,
    bioRecruiter: INITIAL_PROFILE.bioRecruiter,
    skills: cleanedSkills,
    dsWorkspace: INITIAL_PROFILE.dsWorkspace,
  };
  delete migrated.dsTrack;
  return migrated;
}

export function mapSecurityRow(row) {
  return {
    passwordHash: row?.password_hash || '',
    passwordSalt: row?.password_salt || '',
    recoveryEmail: row?.recovery_email || '',
    recoveryPhone: row?.recovery_phone || '',
    tokenVersion: Number(row?.token_version || 1),
    updatedAt: row?.updated_at || nowIso(),
  };
}

export function mapInquiryRow(row) {
  return {
    id: row.id,
    audience: row.audience,
    name: row.name,
    email: row.email,
    company: row.company,
    scope: row.scope,
    budgetOrRole: row.budget_or_role,
    message: row.message,
    createdAt: row.created_at,
  };
}
