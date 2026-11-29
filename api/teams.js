import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

const PHASE1_LEADERS = [
  "PRATHEEK",
  "T AKSHATHA PAI",
  "AMINA FATHIMA",
  "PRATHVIK",
  "RACHANA",
  "AYISHA ZAHEERA S P"
];

const LOCKED_PRATHEEK_MEMBERS = [
  "NISHITH",
  "SANT SIDDAPPA METAGUDDA",
  "SHRIPAD"
];

const PHASE1_DEADLINE_MS = new Date("2026-11-25T23:59:00+05:30").getTime();
const PHASE2_DEADLINE_MS = new Date("2026-12-30T23:59:00+05:30").getTime();

// 5 teams of 5 + 3 teams of 6 = 43 students
const PHASE2_TEAM_CAPACITIES = [5, 5, 5, 5, 5, 6, 6, 6];

// Locked leaders for Teams 1–7; Team 8 leader remains open for selection
const LOCKED_PHASE2_LEADERS = [
  "KIRTHAN SADANANDA POOJARY",
  "DEEKSHA",
  "MANOJNA J",
  "SANJANA GADDADA",
  "VADLA REDDY LAKSHMI",
  "BHOOMIKA JAIN",
  "SHREEYAJITH BHAT M R",
  null
];

const PHASE2_STUDENTS = [
  "AGASTHYA M",
  "VADLA REDDY LAKSHMI",
  "KIRTHAN SADANANDA POOJARY",
  "PRANAM Y ACHARYA",
  "ANVITHA KUMARI",
  "BINDU",
  "CHAITHANYA",
  "DEEKSHA",
  "MANOJ MEDLERI",
  "MANOJNA J",
  "MOHAMMED RAIF MOHAMMED RAFIQUE DUKANDAR",
  "NAMRITHA",
  "RAKSHITHA B S",
  "S R HARSHITA",
  "SAKSHI G KULAL",
  "SATISH",
  "SHARANAPPA BASAPPA BINGI",
  "SUDHEEKSHA NAIK",
  "UVAIS USMAN MONNA",
  "VEEKSHITHA",
  "VENKATESH SHANKAR RATHOD",
  "JAMEELA ZAITHUN",
  "MANSHA GOPAL TIWARI",
  "SANJANA G PARADKAR",
  "SHUBHALAXMI",
  "THRISHA N D",
  "BHOOMIKA JAIN",
  "DHANIK E",
  "DHANVI SANJEEVA POOJARY",
  "HANSIKA H P",
  "HARSHITHA",
  "SANJANA GADDADA",
  "SANVI L RAI",
  "VIHAN JAIN",
  "SRINANDANA",
  "MOHAMMED AMAAN",
  "SHREEYAJITH BHAT M R",
  "CHITHRA",
  "DEEKSHA",
  "JYOTHI",
  "PRATIKSHA",
  "YASHASWI T G",
  "ISHWARYA"
];

function createDefaultPhase1Rosters() {
  const data = {};
  PHASE1_LEADERS.forEach((leader) => {
    data[leader] =
      leader === "PRATHEEK"
        ? [...LOCKED_PRATHEEK_MEMBERS, null]
        : [null, null, null, null];
  });
  return data;
}

function normalizePhase1Rosters(input) {
  const base = createDefaultPhase1Rosters();
  if (!input || typeof input !== "object") return base;

  const seen = new Set(PHASE1_LEADERS);
  PHASE1_LEADERS.forEach((leader) => {
    const slots = Array.isArray(input[leader]) ? input[leader] : [];
    for (let i = 0; i < 4; i++) {
      if (leader === "PRATHEEK" && i < 3) {
        base[leader][i] = LOCKED_PRATHEEK_MEMBERS[i];
        continue;
      }
      const candidate = typeof slots[i] === "string" && slots[i].trim() ? slots[i].trim() : null;
      if (candidate && !seen.has(candidate)) {
        seen.add(candidate);
        base[leader][i] = candidate;
      } else {
        base[leader][i] = null;
      }
    }
  });

  return base;
}

function createDefaultPhase2Teams() {
  return PHASE2_TEAM_CAPACITIES.map((capacity, index) => ({
    id: index + 1,
    name: `Team ${index + 1}`,
    capacity,
    leader: LOCKED_PHASE2_LEADERS[index] || null,
    members: Array(capacity - 1).fill(null)
  }));
}

function isValidPhase2Student(name) {
  return typeof name === "string" && PHASE2_STUDENTS.includes(name);
}

function normalizePhase2Teams(input) {
  const defaults = createDefaultPhase2Teams();
  if (!Array.isArray(input)) return defaults;

  const seen = new Set();

  // First reserve all locked Phase 2 leaders so they cannot be duplicated or removed
  defaults.forEach((team) => {
    if (team.leader) {
      seen.add(team.leader);
    }
  });

  return defaults.map((team, idx) => {
    const raw = input[idx] || {};
    const memberCount = team.capacity - 1;
    const lockedLeader = LOCKED_PHASE2_LEADERS[idx] || null;

    let leader = lockedLeader;
    if (!lockedLeader) {
      const rawLeader = typeof raw.leader === "string" ? raw.leader.trim() : "";
      if (rawLeader && isValidPhase2Student(rawLeader) && !seen.has(rawLeader)) {
        seen.add(rawLeader);
        leader = rawLeader;
      } else {
        leader = null;
      }
    }

    const rawMembers = Array.isArray(raw.members) ? raw.members : [];
    const members = Array(memberCount).fill(null);

    for (let i = 0; i < memberCount; i++) {
      const candidate = typeof rawMembers[i] === "string" ? rawMembers[i].trim() : "";
      if (candidate && isValidPhase2Student(candidate) && !seen.has(candidate)) {
        seen.add(candidate);
        members[i] = candidate;
      }
    }

    return {
      ...team,
      leader,
      members
    };
  });
}

async function ensureSchema() {
  await sql`
    CREATE TABLE IF NOT EXISTS team_state (
      id INTEGER PRIMARY KEY,
      rosters JSONB NOT NULL,
      phase2_teams JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    ALTER TABLE team_state
    ADD COLUMN IF NOT EXISTS phase2_teams JSONB NOT NULL DEFAULT '[]'::jsonb
  `;

  const rows = await sql`SELECT id, rosters, phase2_teams FROM team_state WHERE id = 1`;
  const defaultP1 = createDefaultPhase1Rosters();
  const defaultP2 = createDefaultPhase2Teams();

  if (rows.length === 0) {
    await sql`
      INSERT INTO team_state (id, rosters, phase2_teams)
      VALUES (1, ${JSON.stringify(defaultP1)}::jsonb, ${JSON.stringify(defaultP2)}::jsonb)
    `;
    return {
      rosters: defaultP1,
      phase2Teams: defaultP2
    };
  }

  const rosters = normalizePhase1Rosters(rows[0].rosters);
  const hasPhase2 = Array.isArray(rows[0].phase2_teams) && rows[0].phase2_teams.length === 8;
  const phase2Teams = hasPhase2 ? normalizePhase2Teams(rows[0].phase2_teams) : defaultP2;

  if (!hasPhase2 || JSON.stringify(rows[0].phase2_teams) !== JSON.stringify(phase2Teams)) {
    await sql`
      UPDATE team_state
      SET phase2_teams = ${JSON.stringify(phase2Teams)}::jsonb
      WHERE id = 1
    `;
  }

  return { rosters, phase2Teams };
}

export default async function handler(req, res) {
  try {
    const current = await ensureSchema();
    const now = Date.now();
    const phase1AutoAssigned = now >= PHASE1_DEADLINE_MS;
    const phase2AutoAssigned = now >= PHASE2_DEADLINE_MS;

    if (req.method === "GET") {
      return res.status(200).json({
        rosters: current.rosters,
        phase2Teams: current.phase2Teams,
        autoAssigned: phase1AutoAssigned,
        phase2AutoAssigned
      });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
      const targetPhase = body.phase === 2 ? 2 : 1;

      if (targetPhase === 2) {
        if (phase2AutoAssigned) {
          return res.status(423).json({
            error: "Phase 2 selection auto-locked on December 30 at 11:59 PM.",
            phase2Teams: current.phase2Teams,
            phase2AutoAssigned: true
          });
        }

        const sanitizedTeams = normalizePhase2Teams(body.phase2Teams);
        await sql`
          UPDATE team_state
          SET phase2_teams = ${JSON.stringify(sanitizedTeams)}::jsonb,
              updated_at = NOW()
          WHERE id = 1
        `;

        return res.status(200).json({
          rosters: current.rosters,
          phase2Teams: sanitizedTeams,
          autoAssigned: phase1AutoAssigned,
          phase2AutoAssigned: false
        });
      }

      if (phase1AutoAssigned) {
        return res.status(423).json({
          error: "Phase 1 selection closed on November 25 at 11:59 PM.",
          rosters: current.rosters,
          autoAssigned: true
        });
      }

      const sanitizedRosters = normalizePhase1Rosters(body.rosters);
      await sql`
        UPDATE team_state
        SET rosters = ${JSON.stringify(sanitizedRosters)}::jsonb,
            updated_at = NOW()
        WHERE id = 1
      `;

      return res.status(200).json({
        rosters: sanitizedRosters,
        phase2Teams: current.phase2Teams,
        autoAssigned: false,
        phase2AutoAssigned
      });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/teams error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
