import roadmapText from './roadmap.txt?raw';
import type { SeedSubject } from './seedBank';

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const cleanTopic = (line: string) =>
  line
    .replace(/^\d+\.\s*/, '')
    .replace(/^[-*]\s*/, '')
    .replace(/^Assignment:\s*/i, 'Assignment: ')
    .replace(/\*\*/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\.$/, '')
    .trim();

function splitTableTopics(value: string): string[] {
  return value
    .split(/,\s*|\s+and\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function parseRoadmapSeed(): SeedSubject[] {
  const lines = roadmapText.replace(/\r/g, '').split('\n');
  const phaseNames = new Map<number, string>();

  for (const line of lines) {
    const match = line.match(/^# \*\*\d+\.\s*Phase\s+(\d+)\s*[—-]\s*(.+?)\*\*$/);
    if (match) phaseNames.set(Number(match[1]), match[2].trim());
  }

  const subjects = new Map<string, SeedSubject>();
  let currentPhase = 0;
  let currentSubject: SeedSubject | null = null;
  let currentModule: [string, string[]] | null = null;

  for (let i = 0; i < lines.length; i += 1) {
    const phase = lines[i].match(/^# \*\*\d+\.\s*Phase\s+(\d+)\s*[—-]\s*(.+?)\*\*$/);
    if (phase) {
      currentPhase = Number(phase[1]);
      const name = phaseNames.get(currentPhase) ?? phase[2].trim();
      const id = slug(name);
      currentSubject = {
        id,
        name,
        category: currentPhase <= 3 ? 'Foundation' : currentPhase <= 9 ? 'AI / ML' : 'Development',
        description: `Complete the topics and projects for Phase ${currentPhase}: ${name}.`,
        baseTools: [],
        track: 'main',
        hoursPerTopic: 3,
        modules: [],
      };
      subjects.set(id, currentSubject);
      currentModule = null;
      continue;
    }

    const week = lines[i].match(/^## \*\*(Week\s+\d+\s*[—-]\s*(.+))\*\*$/);
    if (week && currentSubject) {
      currentModule = [week[1].trim(), []];
      currentSubject.modules.push(currentModule);
      continue;
    }

    const finalAssessment = lines[i].match(/^## \*\*(Day\s+365\s*[—-]\s*(.+))\*\*$/);
    if (finalAssessment && currentSubject) {
      currentModule = [finalAssessment[1].trim(), []];
      currentSubject.modules.push(currentModule);
      continue;
    }

    if (!currentModule) continue;

    const numbered = lines[i].match(/^(\d+)\.\s+(.+)$/);
    const bullet = lines[i].match(/^-\s+(.+)$/);
    const assignment = lines[i].match(/^Assignment:\s*(.+)$/i);
    const project = lines[i].match(/^(?:\*\*Projects?:\*\*|\*\*Practical deployment:\*\*)\s*(.+)$/i);
    const taggedAssignment = lines[i].match(/^(?:Suggested project|Every project should contain):\s*(.*)$/i);

    const raw = numbered?.[2] ?? bullet?.[1] ?? assignment?.[1] ?? project?.[1] ?? taggedAssignment?.[1];
    if (!raw) continue;

    let topic = cleanTopic(assignment ? `Assignment: ${raw}` : raw);
    if (taggedAssignment && taggedAssignment[1]) topic = cleanTopic(taggedAssignment[1]);
    if (topic) currentModule[1].push(topic);
  }

  const analytics = subjects.get('data-analytics');
  const projectsModule = analytics?.modules.find(([name]) => name.startsWith('Week 5 — Data Analytics Projects'));
  if (analytics && projectsModule) {
    const projectNames = projectsModule[1].filter((title) => /^Project:/i.test(title));
    const checklist = projectsModule[1].filter((title) => !/^Project:/i.test(title));
    analytics.checklists = Object.fromEntries(projectNames.map((title) => [title, checklist]));
    projectsModule[1] = projectNames;
  }

  const dsa: SeedSubject = {
    id: 'dsa-cpp',
    name: 'DSA with C++',
    category: 'Programming',
    description: 'Daily 12 AM to 1 AM DSA practice throughout the year.',
    baseTools: ['cpp'],
    track: 'parallel',
    hoursPerTopic: 12,
    modules: [],
  };
  let inDsaTable = false;
  let inEnglishTable = false;
  const english: SeedSubject = {
    id: 'english',
    name: 'English Speaking and Communication',
    category: 'Communication',
    description: 'Daily 11 PM to 12 AM English speaking practice throughout the year.',
    baseTools: [],
    track: 'parallel',
    hoursPerTopic: 6,
    modules: [],
  };

  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].includes('# **14. Daily DSA roadmap**')) inDsaTable = true;
    if (lines[i].includes('# **15. English speaking roadmap**')) {
      inDsaTable = false;
      inEnglishTable = true;
    }
    if (lines[i].includes('# **16. Weekly study method**')) inEnglishTable = false;

    if (inDsaTable) {
      const dsaModule = lines[i].match(/^## \*\*(.+?)\*\*$/);
      if (dsaModule) {
        dsa.modules.push([dsaModule[1].trim(), []]);
        continue;
      }

      const dsaTopic = lines[i].match(/^-\s+(.+)$/);
      if (dsaTopic && dsa.modules.length > 0) {
        dsa.modules[dsa.modules.length - 1][1].push(cleanTopic(dsaTopic[1]));
        continue;
      }
    }

    const row = lines[i].match(/^\|\s*(Month\s+\d+|\d+)\s*\|\s*(.*?)\s*\|\s*$/);
    if (row && inDsaTable && dsa.modules.length === 1) dsa.modules[0][1].push(...splitTableTopics(row[2]));
    if (row && inEnglishTable) english.modules[0]?.[1].push(...splitTableTopics(row[2]));

    if (inEnglishTable) {
      const englishDay = lines[i].match(/^### \*\*(.+?)\*\*$/);
      if (englishDay) {
        english.modules.push([englishDay[1].trim(), []]);
        continue;
      }
      const englishTopic = lines[i].match(/^-\s+(.+)$/);
      if (englishTopic && english.modules.length > 0) {
        english.modules[english.modules.length - 1][1].push(cleanTopic(englishTopic[1]));
      }
    }
  }

  if (dsa.modules.some(([, topics]) => topics.length)) subjects.set(dsa.id, dsa);
  if (english.modules[0][1].length) subjects.set(english.id, english);

  return [...subjects.values()];
}
