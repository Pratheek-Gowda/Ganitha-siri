import { neon } from '@neondatabase/serverless';

// Idea submission / editing cutoff: December 2, 2026 at 11:59:00 PM IST (+05:30)
const IDEA_DEADLINE_MS = new Date('2026-12-02T23:59:00+05:30').getTime();

const PHASES = {
  1: {
    leaders: [
      "PRATHEEK",
      "T AKSHATHA PAI",
      "ANANYA",
      "PRATHVIK",
      "RACHANA",
      "AYISHA ZAHEERA S P"
    ],
    allStudents: [
      "AISHA LUBABA", "NISHITH", "KISHAN", "SANT SIDDAPPA METAGUDDA",
      "T AKSHATHA PAI", "AYISHA ZAHEERA S P", "BASAVARAJU", "LAKSHMI G D",
      "NIRIKSHA", "PRATHEEK", "SHREERAKSHA K S", "SHRIPAD",
      "ANANYA MANJUNATH HEDGE", "PRATHVIK", "YATHISH", "VIDYASHREE YALLAPPA KARAGANNI",
      "AYESHA", "JANAH TABARAK SHEIKH", "MONU R", "SIENNA DSOUZA",
      "AMINA FATHIMA", "B THRISHA SALIYAN", "HARSHASHRI", "MANISHA",
      "RACHANA", "TARUN", "ANANYA", "SHRITHAN S SHETTY",
      "POORNIMA", "KAUSHAL"
    ],
    slotCounts: {
      "PRATHEEK": 4,
      "T AKSHATHA PAI": 4,
      "ANANYA": 4,
      "PRATHVIK": 4,
      "RACHANA": 4,
      "AYISHA ZAHEERA S P": 4
    },
    lockedSlots: {
      "PRATHEEK": ["NISHITH", "SANT SIDDAPPA METAGUDDA", "SHRIPAD"]
    },
    deadlineMs: new Date('2026-11-25T23:59:00+05:30').getTime()
  },
  2: {
    leaders: [
      "KIRTHAN SADANANDA POOJARY",
      "DEEKSHA (MCS)",
      "MANOJNA J",
      "SANJANA GADDADA",
      "VADLA REDDY LAKSHMI",
      "BHOOMIKA JAIN",
      "SHREEYAJITH BHAT M R"
    ],
    allStudents: [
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
      "DEEKSHA (MCS)",
      "JYOTHI",
      "PRATIKSHA",
      "YASHASWI T G",
      "ISHWARYA"
    ],
    slotCounts: {
      "KIRTHAN SADANANDA POOJARY": 5,
      "DEEKSHA (MCS)": 5,
      "MANOJNA J": 5,
      "SANJANA GADDADA": 5,
      "VADLA REDDY LAKSHMI": 5,
      "BHOOMIKA JAIN": 5,
      "SHREEYAJITH BHAT M R": 5
    },
    lockedSlots: {},
    deadlineMs: new Date('2026-11-30T23:59:00+05:30').getTime()
  }
};

function createDefaultRosters(config) {
  const rosters = {};
  for (const leader of config.leaders) {
    const count = config.slotCounts[leader];
    const arr = Array(count).fill(null);
    const locked = config.lockedSlots[leader] || [];
    locked.forEach((member, idx) => {
      if (idx < count) arr[idx] = member;
    });
    rosters[leader] = arr;
  }
  return rosters;
}

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);
  const phaseParam = Number(req.query?.phase || req.body?.phase || 2);
  const phaseId = phaseParam === 1 ? 1 : 2;
  const config = PHASES[phaseId];

  try {
    // Ensure the ideas JSONB column exists on team_allocations
    await sql`
      ALTER TABLE team_allocations
      ADD COLUMN IF NOT EXISTS ideas JSONB DEFAULT '{}'::jsonb
    `;

    // 1. Fetch current state from Neon (auto-initialize row if missing)
    let rows = await sql`
      SELECT rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas
      FROM team_allocations
      WHERE id = ${phaseId}
    `;

    if (rows.length === 0) {
      const initialRosters = createDefaultRosters(config);
      await sql`
        INSERT INTO team_allocations (id, rosters, auto_assigned, ideas, updated_at)
        VALUES (${phaseId}, ${JSON.stringify(initialRosters)}::jsonb, FALSE, '{}'::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      rows = await sql`
        SELECT rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas
        FROM team_allocations
        WHERE id = ${phaseId}
      `;
    }

    let { rosters, auto_assigned, ideas } = rows[0];
    if (!ideas || typeof ideas !== 'object') {
      ideas = {};
    }

    // Migrate legacy Phase 1 leader key from AMINA FATHIMA -> ANANYA if present in Neon
    if (phaseId === 1 && rosters["AMINA FATHIMA"] && !rosters["ANANYA"]) {
      rosters["ANANYA"] = rosters["AMINA FATHIMA"].map(m =>
        m === "ANANYA" ? "AMINA FATHIMA" : m
      );
      delete rosters["AMINA FATHIMA"];

      if (ideas["AMINA FATHIMA"] && !ideas["ANANYA"]) {
        ideas["ANANYA"] = ideas["AMINA FATHIMA"];
        delete ideas["AMINA FATHIMA"];
      }

      await sql`
        UPDATE team_allocations
        SET rosters = ${JSON.stringify(rosters)}::jsonb,
            ideas = ${JSON.stringify(ideas)}::jsonb,
            updated_at = NOW()
        WHERE id = 1
      `;
    }

    // Ensure KAUSHAL is in ANANYA's group and AMINA FATHIMA is in AYISHA ZAHEERA S P's group (Phase 1)
    if (phaseId === 1) {
      let rosterAdjusted = false;
      const zaheeraLeader = "AYISHA ZAHEERA S P";
      const ananyaLeader = "ANANYA";

      // Remove KAUSHAL and AMINA FATHIMA from any other group first
      for (const leader of config.leaders) {
        if (!Array.isArray(rosters[leader])) continue;
        rosters[leader] = rosters[leader].map(member => {
          if (leader !== ananyaLeader && member === "KAUSHAL") {
            rosterAdjusted = true;
            return null;
          }
          if (leader !== zaheeraLeader && member === "AMINA FATHIMA") {
            rosterAdjusted = true;
            return null;
          }
          return member;
        });
      }

      // Place KAUSHAL in ANANYA's group
      if (Array.isArray(rosters[ananyaLeader]) && !rosters[ananyaLeader].includes("KAUSHAL")) {
        const emptyIdx = rosters[ananyaLeader].indexOf(null);
        if (emptyIdx !== -1) {
          rosters[ananyaLeader][emptyIdx] = "KAUSHAL";
          rosterAdjusted = true;
        }
      }

      // Place AMINA FATHIMA in AYISHA ZAHEERA S P's group
      if (Array.isArray(rosters[zaheeraLeader]) && !rosters[zaheeraLeader].includes("AMINA FATHIMA")) {
        const emptyIdx = rosters[zaheeraLeader].indexOf(null);
        if (emptyIdx !== -1) {
          rosters[zaheeraLeader][emptyIdx] = "AMINA FATHIMA";
          rosterAdjusted = true;
        }
      }

      if (rosterAdjusted) {
        await sql`
          UPDATE team_allocations
          SET rosters = ${JSON.stringify(rosters)}::jsonb,
              updated_at = NOW()
          WHERE id = 1
        `;
      }
    }

    // Normalize roster lengths
    for (const leader of config.leaders) {
      const expected = config.slotCounts[leader];
      if (!Array.isArray(rosters[leader])) {
        rosters[leader] = Array(expected).fill(null);
      } else if (rosters[leader].length !== expected) {
        const resized = Array(expected).fill(null);
        for (let i = 0; i < Math.min(expected, rosters[leader].length); i++) {
          resized[i] = rosters[leader][i];
        }
        rosters[leader] = resized;
      }
    }

    // 2. Server-side auto-assign check if past team selection deadline
    if (Date.now() >= config.deadlineMs && !auto_assigned) {
      const assigned = new Set(config.leaders);
      Object.values(rosters).flat().forEach(name => {
        if (name) assigned.add(name);
      });

      const remaining = config.allStudents.filter(s => !assigned.has(s));
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }

      let idx = 0;
      for (const leader of config.leaders) {
        const slotCount = config.slotCounts[leader];
        for (let slot = 0; slot < slotCount; slot++) {
          if (!rosters[leader][slot] && idx < remaining.length) {
            rosters[leader][slot] = remaining[idx++];
          }
        }
      }

      auto_assigned = true;
      await sql`
        UPDATE team_allocations
        SET rosters = ${JSON.stringify(rosters)}::jsonb,
            auto_assigned = TRUE,
            updated_at = NOW()
        WHERE id = ${phaseId}
      `;
    }

    // 3. Handle GET request (sync rosters + open ideas to clients)
    if (req.method === 'GET') {
      return res.status(200).json({
        phase: phaseId,
        rosters,
        ideas,
        autoAssigned: auto_assigned,
        ideaClosed: Date.now() >= IDEA_DEADLINE_MS
      });
    }

    // 4. Handle POST request (single-team idea submission / overwrite with revision history)
    if (req.method === 'POST') {
      if (Date.now() >= IDEA_DEADLINE_MS) {
        return res.status(403).json({
          error: 'Idea submission window closed on Dec 2, 11:59 PM. Please consult the Department of Mathematics.'
        });
      }

      const { leader, title, description, updatedBy } = req.body || {};

      if (!leader || !config.leaders.includes(leader)) {
        return res.status(400).json({ error: 'Invalid team leader selected.' });
      }

      const cleanTitle = typeof title === 'string' ? title.trim() : '';
      const cleanDescription = typeof description === 'string' ? description.trim() : '';
      const cleanEditor = typeof updatedBy === 'string' ? updatedBy.trim() : '';

      if (!cleanTitle || !cleanDescription) {
        return res.status(400).json({ error: 'Both short model title and description are required.' });
      }

      const nowIso = new Date().toISOString();
      const existing = ideas[leader];
      const history = Array.isArray(existing?.history) ? [...existing.history] : [];

      if (existing && existing.title) {
        history.push({
          title: existing.title,
          description: existing.description || '',
          updatedBy: existing.updatedBy || '',
          updatedAt: existing.updatedAt || nowIso
        });
      }

      const nextEntry = {
        title: cleanTitle,
        description: cleanDescription,
        updatedBy: cleanEditor,
        updatedAt: nowIso,
        history
      };

      // Atomically merge only this leader's idea key in PostgreSQL so concurrent edits across teams never overwrite each other
      const patch = JSON.stringify({ [leader]: nextEntry });
      const updatedRows = await sql`
        UPDATE team_allocations
        SET ideas = COALESCE(ideas, '{}'::jsonb) || ${patch}::jsonb,
            updated_at = NOW()
        WHERE id = ${phaseId}
        RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, auto_assigned
      `;

      const updated = updatedRows[0];
      return res.status(200).json({
        phase: phaseId,
        rosters: updated.rosters,
        ideas: updated.ideas,
        autoAssigned: updated.auto_assigned
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database sync failed' });
  }
}