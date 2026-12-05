import { neon } from '@neondatabase/serverless';

const DEFAULT_PIN = "890";
const DEFAULT_TEACHER_PIN = "1234";
const PHASE_IDS = [1, 2, 3];

const DEFAULT_GLOBAL_SETTINGS = {
  ideaDeadlineIso: "2026-12-12T23:59:00+05:30",
  noDeadline: false,
  modelSubmissionLabel: "Dec 15",
  exhibitionDatesLabel: "Jan 6 – Jan 10",
  bannerEnabled: false,
  bannerText: "",
  bannerType: "amber",
  adminPin: DEFAULT_PIN,
  teacherPin: DEFAULT_TEACHER_PIN
};

const DEFAULT_PHASES = {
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
    deadlineIso: "2026-11-25T23:59:00+05:30"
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
    deadlineIso: "2026-11-30T23:59:00+05:30"
  },
  3: {
    leaders: [
      "KHUSHI MANNUR",
      "NEHER ARSHIYA",
      "MEGHA",
      "VIDYADHAR SIDDANAGOUD MANGALORE",
      "BHUVAN YESHWANTH B N"
    ],
    allStudents: [
      "KHUSHI MANNUR", "DEEPALI J", "SHRADDHA", "ARSHITHA", "SHREEDEVI", "SHREYA",
      "NEHER ARSHIYA", "ADITHI P SHETTY", "SHREYA SALIAN", "PRINCITA DSOUZA", "KHATHIJA SHAMIYA", "VARSHA",
      "MEGHA", "POORNIMA", "VIDYASHREE", "PRANAMYA", "K PRARTHANA", "PUNYASHREE",
      "VIDYADHAR SIDDANAGOUD MANGALORE", "GANESH CHIDANANDA HEGDE", "ADARSH", "PRANITH", "PRASHANTHI", "RAKSHITHA M",
      "BHUVAN YESHWANTH B N", "SUBRAMANYA NADUVINAMANI", "AKASH BANGERA", "ANGELO MATHEW JOSEPH", "KARTIK AMBIGER", "NISHMA POOJARY"
    ],
    slotCounts: {
      "KHUSHI MANNUR": 5,
      "NEHER ARSHIYA": 5,
      "MEGHA": 5,
      "VIDYADHAR SIDDANAGOUD MANGALORE": 5,
      "BHUVAN YESHWANTH B N": 5
    },
    lockedSlots: {
      "KHUSHI MANNUR": ["DEEPALI J", "SHRADDHA", "ARSHITHA", "SHREEDEVI", "SHREYA"],
      "NEHER ARSHIYA": ["ADITHI P SHETTY", "SHREYA SALIAN", "PRINCITA DSOUZA", "KHATHIJA SHAMIYA", "VARSHA"],
      "MEGHA": ["POORNIMA", "VIDYASHREE", "PRANAMYA", "K PRARTHANA", "PUNYASHREE"],
      "VIDYADHAR SIDDANAGOUD MANGALORE": ["GANESH CHIDANANDA HEGDE", "ADARSH", "PRANITH", "PRASHANTHI", "RAKSHITHA M"],
      "BHUVAN YESHWANTH B N": ["SUBRAMANYA NADUVINAMANI", "AKASH BANGERA", "ANGELO MATHEW JOSEPH", "KARTIK AMBIGER", "NISHMA POOJARY"]
    },
    deadlineIso: "2026-12-02T23:59:00+05:30"
  }
};

function createDefaultRosters(config) {
  const rosters = {};
  for (const leader of config.leaders) {
    const count = config.slotCounts[leader] ?? 4;
    const arr = Array(count).fill(null);
    const locked = (config.lockedSlots && config.lockedSlots[leader]) || [];
    locked.forEach((member, idx) => {
      if (idx < count) arr[idx] = member;
    });
    rosters[leader] = arr;
  }
  return rosters;
}

function normalizePhaseConfig(rawConfig, phaseId) {
  const fallback = DEFAULT_PHASES[phaseId] || DEFAULT_PHASES[2];
  if (!rawConfig || typeof rawConfig !== 'object' || !Array.isArray(rawConfig.leaders)) {
    return JSON.parse(JSON.stringify(fallback));
  }
  const leaders = rawConfig.leaders.filter(l => typeof l === 'string' && l.trim()).map(l => l.trim());
  const allStudents = Array.isArray(rawConfig.allStudents)
    ? rawConfig.allStudents.filter(s => typeof s === 'string' && s.trim()).map(s => s.trim())
    : [...fallback.allStudents];
  const slotCounts = {};
  for (const leader of leaders) {
    const count = Number(rawConfig.slotCounts?.[leader]);
    slotCounts[leader] = Number.isFinite(count) && count >= 0 && count <= 20 ? count : 4;
  }
  const lockedSlots = rawConfig.lockedSlots && typeof rawConfig.lockedSlots === 'object' ? rawConfig.lockedSlots : {};
  const deadlineIso = typeof rawConfig.deadlineIso === 'string' && rawConfig.deadlineIso
    ? rawConfig.deadlineIso
    : fallback.deadlineIso;

  return {
    leaders,
    allStudents,
    slotCounts,
    lockedSlots,
    deadlineIso
  };
}

function normalizeGlobalSettings(raw) {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_GLOBAL_SETTINGS };
  }
  return {
    ideaDeadlineIso: typeof raw.ideaDeadlineIso === 'string' && raw.ideaDeadlineIso
      ? raw.ideaDeadlineIso
      : DEFAULT_GLOBAL_SETTINGS.ideaDeadlineIso,
    noDeadline: Boolean(raw.noDeadline),
    modelSubmissionLabel: typeof raw.modelSubmissionLabel === 'string' && raw.modelSubmissionLabel.trim()
      ? raw.modelSubmissionLabel.trim()
      : DEFAULT_GLOBAL_SETTINGS.modelSubmissionLabel,
    exhibitionDatesLabel: typeof raw.exhibitionDatesLabel === 'string' && raw.exhibitionDatesLabel.trim()
      ? raw.exhibitionDatesLabel.trim()
      : DEFAULT_GLOBAL_SETTINGS.exhibitionDatesLabel,
    bannerEnabled: Boolean(raw.bannerEnabled),
    bannerText: typeof raw.bannerText === 'string' ? raw.bannerText : "",
    bannerType: ["amber", "rose", "emerald", "sky"].includes(raw.bannerType) ? raw.bannerType : "amber",
    adminPin: typeof raw.adminPin === 'string' && raw.adminPin.trim() ? raw.adminPin.trim() : DEFAULT_PIN,
    teacherPin: typeof raw.teacherPin === 'string' && raw.teacherPin.trim() ? raw.teacherPin.trim() : DEFAULT_TEACHER_PIN
  };
}

function stripPinForPublic(settings) {
  const { adminPin, teacherPin, ...publicSettings } = settings;
  return publicSettings;
}

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);
  const phaseParam = Number(req.query?.phase || req.body?.phase || 2);
  const phaseId = PHASE_IDS.includes(phaseParam) ? phaseParam : 2;

  try {
    // Ensure schema columns exist
    await sql`
      CREATE TABLE IF NOT EXISTS team_allocations (
        id INTEGER PRIMARY KEY,
        rosters JSONB NOT NULL DEFAULT '{}'::jsonb,
        auto_assigned BOOLEAN NOT NULL DEFAULT FALSE,
        ideas JSONB DEFAULT '{}'::jsonb,
        config JSONB DEFAULT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    await sql`
      ALTER TABLE team_allocations
      ADD COLUMN IF NOT EXISTS ideas JSONB DEFAULT '{}'::jsonb
    `;

    await sql`
      ALTER TABLE team_allocations
      ADD COLUMN IF NOT EXISTS config JSONB DEFAULT NULL
    `;

    // 1. Load or initialize Global Settings row (id = 0)
    let globalRows = await sql`
      SELECT config
      FROM team_allocations
      WHERE id = 0
    `;

    if (globalRows.length === 0) {
      await sql`
        INSERT INTO team_allocations (id, rosters, auto_assigned, ideas, config, updated_at)
        VALUES (0, '{}'::jsonb, FALSE, '{}'::jsonb, ${JSON.stringify(DEFAULT_GLOBAL_SETTINGS)}::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      globalRows = await sql`SELECT config FROM team_allocations WHERE id = 0`;
    }

    let globalSettings = normalizeGlobalSettings(globalRows[0]?.config);

    // 2. Load or initialize requested Phase row (id = 1, 2, or 3)
    let rows = await sql`
      SELECT rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas, config
      FROM team_allocations
      WHERE id = ${phaseId}
    `;

    if (rows.length === 0) {
      const defaultCfg = DEFAULT_PHASES[phaseId];
      const initialRosters = createDefaultRosters(defaultCfg);
      await sql`
        INSERT INTO team_allocations (id, rosters, auto_assigned, ideas, config, updated_at)
        VALUES (${phaseId}, ${JSON.stringify(initialRosters)}::jsonb, FALSE, '{}'::jsonb, ${JSON.stringify(defaultCfg)}::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      rows = await sql`
        SELECT rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas, config
        FROM team_allocations
        WHERE id = ${phaseId}
      `;
    }

    let { rosters, auto_assigned, ideas, config: rawPhaseConfig } = rows[0];
    if (!ideas || typeof ideas !== 'object') ideas = {};
    if (!rosters || typeof rosters !== 'object') rosters = {};

    let config = normalizePhaseConfig(rawPhaseConfig, phaseId);

    // Backfill config column in DB if it was NULL from older schema
    if (!rawPhaseConfig) {
      await sql`
        UPDATE team_allocations
        SET config = ${JSON.stringify(config)}::jsonb
        WHERE id = ${phaseId}
      `;
    }

    // Normalize roster arrays to match config leaders & slotCounts
    let rosterNormalized = false;
    const cleanRosters = {};
    for (const leader of config.leaders) {
      const expected = config.slotCounts[leader] ?? 4;
      const existingArr = Array.isArray(rosters[leader]) ? rosters[leader] : [];
      if (!Array.isArray(rosters[leader]) || existingArr.length !== expected) {
        rosterNormalized = true;
      }
      const resized = Array(expected).fill(null);
      for (let i = 0; i < Math.min(expected, existingArr.length); i++) {
        resized[i] = existingArr[i] || null;
      }
      cleanRosters[leader] = resized;
    }
    rosters = cleanRosters;

    if (rosterNormalized) {
      await sql`
        UPDATE team_allocations
        SET rosters = ${JSON.stringify(rosters)}::jsonb,
            updated_at = NOW()
        WHERE id = ${phaseId}
      `;
    }

    // 3. Server-side auto-assign check if past team selection deadline
    const phaseDeadlineMs = new Date(config.deadlineIso).getTime();
    if (Number.isFinite(phaseDeadlineMs) && Date.now() >= phaseDeadlineMs && !auto_assigned) {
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
        const slotCount = config.slotCounts[leader] ?? 4;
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

    const ideaDeadlineMs = new Date(globalSettings.ideaDeadlineIso).getTime();
    const isIdeaClosed = globalSettings.noDeadline
      ? false
      : (Number.isFinite(ideaDeadlineMs) ? Date.now() >= ideaDeadlineMs : false);

    // 4. Handle GET request
    if (req.method === 'GET') {
      return res.status(200).json({
        phase: phaseId,
        rosters,
        ideas,
        config,
        settings: stripPinForPublic(globalSettings),
        autoAssigned: auto_assigned,
        ideaClosed: isIdeaClosed
      });
    }

    // 5. Handle POST request
    if (req.method === 'POST') {
      const body = req.body || {};
      const action = body.action || 'save_idea';

      // --- TEACHER REVIEW ACTIONS (Protected by Teacher PIN: 1234) ---
      if (action.startsWith('teacher_')) {
        const providedPin = String(body.pin || '').trim();
        if (!providedPin || providedPin !== globalSettings.teacherPin) {
          return res.status(401).json({ error: 'Invalid Teacher PIN.' });
        }

        // Verify PIN & load full state for all phases
        if (action === 'teacher_auth') {
          const allPhaseRows = await sql`
            SELECT id, rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas, config
            FROM team_allocations
            WHERE id IN (1, 2, 3)
          `;
          const phasesPayload = {};
          for (const pid of PHASE_IDS) {
            const row = allPhaseRows.find(r => r.id === pid);
            const pCfg = normalizePhaseConfig(row?.config, pid);
            phasesPayload[pid] = {
              rosters: row?.rosters || createDefaultRosters(pCfg),
              ideas: row?.ideas || {},
              config: pCfg,
              autoAssigned: Boolean(row?.auto_assigned)
            };
          }
          return res.status(200).json({
            ok: true,
            settings: stripPinForPublic(globalSettings),
            phases: phasesPayload
          });
        }

        // Approve, Reject, or Reset Review Status + Optional Teacher Remarks
        if (action === 'teacher_review_idea') {
          const { leader, status, comment, reviewerName } = body;
          if (!leader || !config.leaders.includes(leader)) {
            return res.status(400).json({ error: 'Invalid team leader.' });
          }

          const existing = ideas[leader];
          if (!existing || !existing.title) {
            return res.status(400).json({ error: 'This team has not submitted an idea yet.' });
          }

          const allowedStatuses = ['approved', 'rejected', 'pending'];
          const cleanStatus = allowedStatuses.includes(status) ? status : 'pending';
          const cleanComment = typeof comment === 'string' ? comment.trim() : '';
          const cleanReviewer = typeof reviewerName === 'string' && reviewerName.trim()
            ? reviewerName.trim()
            : 'Faculty Reviewer';
          const nowIso = new Date().toISOString();

          const nextEntry = {
            ...existing,
            reviewStatus: cleanStatus,
            teacherComment: cleanComment,
            reviewedBy: cleanStatus === 'pending' ? '' : cleanReviewer,
            reviewedAt: cleanStatus === 'pending' ? '' : nowIso
          };

          const patch = JSON.stringify({ [leader]: nextEntry });
          const updatedRows = await sql`
            UPDATE team_allocations
            SET ideas = COALESCE(ideas, '{}'::jsonb) || ${patch}::jsonb,
                updated_at = NOW()
            WHERE id = ${phaseId}
            RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
          `;

          const updated = updatedRows[0];
          return res.status(200).json({
            ok: true,
            phase: phaseId,
            rosters: updated.rosters,
            ideas: updated.ideas,
            config: updated.config
          });
        }

        return res.status(400).json({ error: 'Unknown teacher action.' });
      }

      // --- ADMIN ACTIONS (Protected by PIN) ---
      if (action.startsWith('admin_')) {
        const providedPin = String(body.pin || '').trim();
        if (!providedPin || providedPin !== globalSettings.adminPin) {
          return res.status(401).json({ error: 'Invalid Admin PIN.' });
        }

        // Verify PIN & load full admin state for all phases
        if (action === 'admin_auth') {
          const allPhaseRows = await sql`
            SELECT id, rosters, auto_assigned, COALESCE(ideas, '{}'::jsonb) AS ideas, config
            FROM team_allocations
            WHERE id IN (1, 2, 3)
          `;
          const phasesPayload = {};
          for (const pid of PHASE_IDS) {
            const row = allPhaseRows.find(r => r.id === pid);
            const pCfg = normalizePhaseConfig(row?.config, pid);
            phasesPayload[pid] = {
              rosters: row?.rosters || createDefaultRosters(pCfg),
              ideas: row?.ideas || {},
              config: pCfg,
              autoAssigned: Boolean(row?.auto_assigned)
            };
          }
          return res.status(200).json({
            ok: true,
            settings: globalSettings,
            phases: phasesPayload
          });
        }

        // Save Global Settings (Deadlines, Banner, Labels, Admin PIN)
        if (action === 'admin_save_settings') {
          const nextSettings = normalizeGlobalSettings({
            ...globalSettings,
            ...(body.settings || {})
          });

          await sql`
            UPDATE team_allocations
            SET config = ${JSON.stringify(nextSettings)}::jsonb,
                updated_at = NOW()
            WHERE id = 0
          `;

          return res.status(200).json({
            ok: true,
            settings: nextSettings
          });
        }

        // Save Phase Configuration (Leaders, Students, Slot Counts, Phase Deadline)
        if (action === 'admin_save_phase_config') {
          const nextConfig = normalizePhaseConfig(body.config, phaseId);
          const nextRosters = {};

          for (const leader of nextConfig.leaders) {
            const count = nextConfig.slotCounts[leader] ?? 4;
            const prevArr = Array.isArray(rosters[leader]) ? rosters[leader] : [];
            const arr = Array(count).fill(null);
            for (let i = 0; i < Math.min(count, prevArr.length); i++) {
              arr[i] = prevArr[i] || null;
            }
            nextRosters[leader] = arr;
          }

          const nextIdeas = {};
          for (const leader of nextConfig.leaders) {
            if (ideas[leader]) {
              nextIdeas[leader] = ideas[leader];
            }
          }

          const updatedRows = await sql`
            UPDATE team_allocations
            SET config = ${JSON.stringify(nextConfig)}::jsonb,
                rosters = ${JSON.stringify(nextRosters)}::jsonb,
                ideas = ${JSON.stringify(nextIdeas)}::jsonb,
                updated_at = NOW()
            WHERE id = ${phaseId}
            RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
          `;

          const updated = updatedRows[0];
          return res.status(200).json({
            ok: true,
            phase: phaseId,
            rosters: updated.rosters,
            ideas: updated.ideas,
            config: updated.config,
            autoAssigned: updated.auto_assigned
          });
        }

        // Save Full Phase Rosters (Manual member assignments / swaps / auto-fill / clear)
        if (action === 'admin_save_rosters') {
          const incomingRosters = body.rosters || {};
          const validatedRosters = {};

          for (const leader of config.leaders) {
            const count = config.slotCounts[leader] ?? 4;
            const arr = Array.isArray(incomingRosters[leader]) ? incomingRosters[leader] : [];
            const cleanArr = Array(count).fill(null);
            for (let i = 0; i < Math.min(count, arr.length); i++) {
              cleanArr[i] = arr[i] && typeof arr[i] === 'string' ? arr[i].trim() : null;
            }
            validatedRosters[leader] = cleanArr;
          }

          const updatedRows = await sql`
            UPDATE team_allocations
            SET rosters = ${JSON.stringify(validatedRosters)}::jsonb,
                auto_assigned = ${Boolean(body.autoAssigned ?? auto_assigned)},
                updated_at = NOW()
            WHERE id = ${phaseId}
            RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
          `;

          const updated = updatedRows[0];
          return res.status(200).json({
            ok: true,
            phase: phaseId,
            rosters: updated.rosters,
            ideas: updated.ideas,
            config: updated.config,
            autoAssigned: updated.auto_assigned
          });
        }

        // Admin Edit or Delete a Team's Idea (Bypasses Deadline)
        if (action === 'admin_save_idea') {
          const { leader, title, description, updatedBy, deleteIdea, reviewStatus, teacherComment, reviewedBy } = body;
          if (!leader || !config.leaders.includes(leader)) {
            return res.status(400).json({ error: 'Invalid team leader.' });
          }

          if (deleteIdea) {
            const updatedRows = await sql`
              UPDATE team_allocations
              SET ideas = COALESCE(ideas, '{}'::jsonb) - ${leader},
                  updated_at = NOW()
              WHERE id = ${phaseId}
              RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
            `;
            const updated = updatedRows[0];
            return res.status(200).json({
              ok: true,
              phase: phaseId,
              rosters: updated.rosters,
              ideas: updated.ideas,
              config: updated.config
            });
          }

          const cleanTitle = typeof title === 'string' ? title.trim() : '';
          const cleanDescription = typeof description === 'string' ? description.trim() : '';
          const cleanEditor = typeof updatedBy === 'string' && updatedBy.trim()
            ? updatedBy.trim()
            : 'Department Admin';

          if (!cleanTitle || !cleanDescription) {
            return res.status(400).json({ error: 'Both title and description are required.' });
          }

          const nowIso = new Date().toISOString();
          const existing = ideas[leader];
          const history = Array.isArray(existing?.history) ? [...existing.history] : [];

          if (existing && existing.title) {
            history.push({
              title: existing.title,
              description: existing.description || '',
              updatedBy: existing.updatedBy || '',
              updatedAt: existing.updatedAt || nowIso,
              reviewStatus: existing.reviewStatus || 'pending',
              teacherComment: existing.teacherComment || '',
              reviewedBy: existing.reviewedBy || '',
              reviewedAt: existing.reviewedAt || ''
            });
          }

          const allowedStatuses = ['approved', 'rejected', 'pending'];
          const nextStatus = allowedStatuses.includes(reviewStatus)
            ? reviewStatus
            : (existing?.reviewStatus || 'pending');
          const nextComment = typeof teacherComment === 'string'
            ? teacherComment.trim()
            : (existing?.teacherComment || '');
          const nextReviewer = nextStatus === 'pending'
            ? ''
            : (typeof reviewedBy === 'string' && reviewedBy.trim() ? reviewedBy.trim() : (existing?.reviewedBy || 'Department Admin'));
          const nextReviewedAt = nextStatus === 'pending'
            ? ''
            : (existing?.reviewedAt || nowIso);

          const nextEntry = {
            title: cleanTitle,
            description: cleanDescription,
            updatedBy: cleanEditor,
            updatedAt: nowIso,
            reviewStatus: nextStatus,
            teacherComment: nextComment,
            reviewedBy: nextReviewer,
            reviewedAt: nextReviewedAt,
            history
          };

          const patch = JSON.stringify({ [leader]: nextEntry });
          const updatedRows = await sql`
            UPDATE team_allocations
            SET ideas = COALESCE(ideas, '{}'::jsonb) || ${patch}::jsonb,
                updated_at = NOW()
            WHERE id = ${phaseId}
            RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
          `;

          const updated = updatedRows[0];
          return res.status(200).json({
            ok: true,
            phase: phaseId,
            rosters: updated.rosters,
            ideas: updated.ideas,
            config: updated.config
          });
        }

        // Admin Edit or Delete Individual History Entries (or Clear All History)
        if (action === 'admin_manage_history') {
          const { leader, subAction, historyIndex, title, description, updatedBy, reviewStatus, teacherComment, reviewedBy } = body;
          if (!leader || !config.leaders.includes(leader)) {
            return res.status(400).json({ error: 'Invalid team leader.' });
          }

          const existing = ideas[leader];
          if (!existing || !existing.title) {
            return res.status(400).json({ error: 'No idea found for this team.' });
          }

          let nextHistory = Array.isArray(existing.history) ? [...existing.history] : [];

          if (subAction === 'clear_all') {
            nextHistory = [];
          } else if (subAction === 'delete_entry') {
            const idx = Number(historyIndex);
            if (!Number.isInteger(idx) || idx < 0 || idx >= nextHistory.length) {
              return res.status(400).json({ error: 'Invalid history version index.' });
            }
            nextHistory.splice(idx, 1);
          } else if (subAction === 'edit_entry') {
            const idx = Number(historyIndex);
            if (!Number.isInteger(idx) || idx < 0 || idx >= nextHistory.length) {
              return res.status(400).json({ error: 'Invalid history version index.' });
            }
            const target = nextHistory[idx];
            const allowedStatuses = ['approved', 'rejected', 'pending'];
            const nextStatus = allowedStatuses.includes(reviewStatus) ? reviewStatus : (target.reviewStatus || 'pending');
            nextHistory[idx] = {
              ...target,
              title: typeof title === 'string' && title.trim() ? title.trim() : target.title,
              description: typeof description === 'string' && description.trim() ? description.trim() : target.description,
              updatedBy: typeof updatedBy === 'string' ? updatedBy.trim() : (target.updatedBy || ''),
              reviewStatus: nextStatus,
              teacherComment: typeof teacherComment === 'string' ? teacherComment.trim() : (target.teacherComment || ''),
              reviewedBy: nextStatus === 'pending' ? '' : (typeof reviewedBy === 'string' ? reviewedBy.trim() : (target.reviewedBy || '')),
              reviewedAt: nextStatus === 'pending' ? '' : (target.reviewedAt || new Date().toISOString())
            };
          } else {
            return res.status(400).json({ error: 'Invalid history sub-action.' });
          }

          const nextEntry = {
            ...existing,
            history: nextHistory
          };

          const patch = JSON.stringify({ [leader]: nextEntry });
          const updatedRows = await sql`
            UPDATE team_allocations
            SET ideas = COALESCE(ideas, '{}'::jsonb) || ${patch}::jsonb,
                updated_at = NOW()
            WHERE id = ${phaseId}
            RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, config, auto_assigned
          `;

          const updated = updatedRows[0];
          return res.status(200).json({
            ok: true,
            phase: phaseId,
            rosters: updated.rosters,
            ideas: updated.ideas,
            config: updated.config
          });
        }

        return res.status(400).json({ error: 'Unknown admin action.' });
      }

      // --- PUBLIC STUDENT IDEA SUBMISSION ---
      if (isIdeaClosed) {
        return res.status(403).json({
          error: 'Idea submission window has closed. Please consult the Department of Mathematics.'
        });
      }

      const { leader, title, description, updatedBy } = body;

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

      if (existing && existing.reviewStatus === 'approved') {
        return res.status(403).json({
          error: 'This model idea has already been approved by faculty and is locked.'
        });
      }

      const history = Array.isArray(existing?.history) ? [...existing.history] : [];

      if (existing && existing.title) {
        history.push({
          title: existing.title,
          description: existing.description || '',
          updatedBy: existing.updatedBy || '',
          updatedAt: existing.updatedAt || nowIso,
          reviewStatus: existing.reviewStatus || 'pending',
          teacherComment: existing.teacherComment || '',
          reviewedBy: existing.reviewedBy || '',
          reviewedAt: existing.reviewedAt || ''
        });
      }

      const nextEntry = {
        title: cleanTitle,
        description: cleanDescription,
        updatedBy: cleanEditor,
        updatedAt: nowIso,
        reviewStatus: 'pending',
        teacherComment: '',
        reviewedBy: '',
        reviewedAt: '',
        history
      };

      const patch = JSON.stringify({ [leader]: nextEntry });
      const updatedRows = await sql`
        UPDATE team_allocations
        SET ideas = COALESCE(ideas, '{}'::jsonb) || ${patch}::jsonb,
            updated_at = NOW()
        WHERE id = ${phaseId}
        RETURNING rosters, COALESCE(ideas, '{}'::jsonb) AS ideas, auto_assigned, config
      `;

      const updated = updatedRows[0];
      return res.status(200).json({
        phase: phaseId,
        rosters: updated.rosters,
        ideas: updated.ideas,
        config: updated.config,
        autoAssigned: updated.auto_assigned
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database sync failed' });
  }
}