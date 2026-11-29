import { neon } from '@neondatabase/serverless';

const PHASES = {
  1: {
    leaders: [
      "PRATHEEK",
      "T AKSHATHA PAI",
      "AMINA FATHIMA",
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
      "AMINA FATHIMA": 4,
      "PRATHVIK": 4,
      "RACHANA": 4,
      "AYISHA ZAHEERA S P": 4
    },
    lockedSlots: {
      "PRATHEEK": ["NISHITH", "SANT SIDDAPPA METAGUDDA", "SHRIPAD"]
    },
    // Nov 25, 2026 11:59:00 PM IST (+05:30)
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
      "DEEKSHA (MCS)",
      "JYOTHI",
      "PRATIKSHA",
      "YASHASWI T G",
      "ISHWARYA"
    ],
    // 1 team of 7 (1 leader + 6 members), 6 teams of 6 (1 leader + 5 members) = 43 total
    slotCounts: {
      "KIRTHAN SADANANDA POOJARY": 6,
      "DEEKSHA (MCS)": 5,
      "MANOJNA J": 5,
      "SANJANA GADDADA": 5,
      "VADLA REDDY LAKSHMI": 5,
      "BHOOMIKA JAIN": 5,
      "SHREEYAJITH BHAT M R": 5
    },
    lockedSlots: {},
    // Nov 30, 2026 11:59:00 PM IST (+05:30)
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
    // 1. Fetch current state from Neon (auto-initialize row if missing)
    let rows = await sql`SELECT rosters, auto_assigned FROM team_allocations WHERE id = ${phaseId}`;
    if (rows.length === 0) {
      const initialRosters = createDefaultRosters(config);
      await sql`
        INSERT INTO team_allocations (id, rosters, auto_assigned, updated_at)
        VALUES (${phaseId}, ${JSON.stringify(initialRosters)}::jsonb, FALSE, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      rows = await sql`SELECT rosters, auto_assigned FROM team_allocations WHERE id = ${phaseId}`;
    }

    let { rosters, auto_assigned } = rows[0];

    // Normalize roster lengths in case of legacy shape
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

    // 2. Server-side auto-assign check if past deadline
    if (Date.now() >= config.deadlineMs && !auto_assigned) {
      const assigned = new Set(config.leaders);
      Object.values(rosters).flat().forEach(name => {
        if (name) assigned.add(name);
      });

      const remaining = config.allStudents.filter(s => !assigned.has(s));
      // Shuffle remaining students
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

    // 3. Handle GET request (sync state to clients)
    if (req.method === 'GET') {
      return res.status(200).json({ phase: phaseId, rosters, autoAssigned: auto_assigned });
    }

    // 4. Handle POST request (save updated roster)
    if (req.method === 'POST') {
      if (auto_assigned || Date.now() >= config.deadlineMs) {
        return res.status(403).json({ error: 'Allocation window is closed and locked.' });
      }

      const incoming = req.body.rosters;
      if (!incoming || typeof incoming !== 'object') {
        return res.status(400).json({ error: 'Invalid roster payload.' });
      }

      // Enforce locked slots if any
      for (const [leader, lockedMembers] of Object.entries(config.lockedSlots)) {
        lockedMembers.forEach((member, idx) => {
          incoming[leader][idx] = member;
        });
      }

      // Validate student names & prevent duplicate assignments across teams
      const validSet = new Set(config.allStudents);
      const seen = new Set(config.leaders);

      for (const leader of config.leaders) {
        const expected = config.slotCounts[leader];
        if (!Array.isArray(incoming[leader]) || incoming[leader].length !== expected) {
          return res.status(400).json({ error: `Invalid slot count for ${leader}.` });
        }
        for (let i = 0; i < expected; i++) {
          const val = incoming[leader][i];
          if (val) {
            if (!validSet.has(val)) {
              return res.status(400).json({ error: `${val} is not in the Phase ${phaseId} student list.` });
            }
            if (seen.has(val)) {
              return res.status(400).json({ error: `${val} is already assigned to another team.` });
            }
            seen.add(val);
          }
        }
      }

      await sql`
        UPDATE team_allocations
        SET rosters = ${JSON.stringify(incoming)}::jsonb,
            updated_at = NOW()
        WHERE id = ${phaseId}
      `;

      return res.status(200).json({ phase: phaseId, rosters: incoming, autoAssigned: false });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database sync failed' });
  }
}