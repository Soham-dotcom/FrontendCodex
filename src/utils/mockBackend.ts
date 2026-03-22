type DemoUser = {
  id: string;
  name: string;
  email: string;
  isFirstLogin: boolean;
  profilePictureUrl: string;
  apiKey: string;
  createdAt: string;
};

type DemoGoal = {
  _id: string;
  title: string;
  description: string;
  targetHours: number;
  techStack: string;
  deadline: string;
  todos?: Array<{ id: string; text: string; completed: boolean }>;
};

type DemoGroup = {
  _id: string;
  name: string;
  description: string;
  visibility: 'public' | 'private';
  createdBy: { _id: string; name: string; email: string };
  createdAt: string;
  members: Array<{ id: string; name: string; email: string; joinedAt: string }>;
};

type DemoNotification = {
  _id: string;
  type: 'deadline_reminder' | 'deadline_missed' | 'goal_completed';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  goalId?: {
    _id: string;
    title: string;
    deadline: string;
  };
};

type DemoTeam = {
  _id: string;
  name: string;
  description: string;
  members: Array<{ _id: string; name: string }>;
};

const demoUser: DemoUser = {
  id: 'demo-user-1',
  name: 'Soham Demo',
  email: 'soham.demo@codetrackr.dev',
  isFirstLogin: false,
  profilePictureUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Soham%20Demo',
  apiKey: 'demo_ck_98f1a3b07d6e4f0cae4f',
  createdAt: '2025-01-10T10:00:00.000Z',
};

let goals: DemoGoal[] = [
  {
    _id: 'goal-1',
    title: 'Build React Dashboard',
    description: 'Create analytics cards, charts, and responsive layout',
    targetHours: 15,
    techStack: 'React, TypeScript, Tailwind',
    deadline: new Date(Date.now() + 5 * 24 * 3600 * 1000).toISOString(),
    todos: [
      { id: 'todo-1', text: 'Create KPI cards', completed: true },
      { id: 'todo-2', text: 'Add trend chart', completed: false },
    ],
  },
  {
    _id: 'goal-2',
    title: 'Improve Group Module',
    description: 'Add discover, join and leaderboard flows',
    targetHours: 10,
    techStack: 'Node.js, MongoDB',
    deadline: new Date(Date.now() + 12 * 24 * 3600 * 1000).toISOString(),
    todos: [{ id: 'todo-3', text: 'Add leave group flow', completed: false }],
  },
];

let groups: DemoGroup[] = [
  {
    _id: 'group-1',
    name: 'Frontend Ninjas',
    description: 'UI/UX focused coders building polished products.',
    visibility: 'public',
    createdBy: { _id: 'owner-1', name: 'Ava', email: 'ava@example.com' },
    createdAt: '2025-02-01T08:00:00.000Z',
    members: [
      { id: demoUser.id, name: demoUser.name, email: demoUser.email, joinedAt: '2025-02-03T09:00:00.000Z' },
      { id: 'm-2', name: 'Riya', email: 'riya@example.com', joinedAt: '2025-02-04T09:00:00.000Z' },
    ],
  },
  {
    _id: 'group-2',
    name: 'Backend Builders',
    description: 'APIs, architecture, and performance enthusiasts.',
    visibility: 'private',
    createdBy: { _id: 'owner-2', name: 'Ishaan', email: 'ishaan@example.com' },
    createdAt: '2025-02-11T10:00:00.000Z',
    members: [{ id: 'm-3', name: 'Kabir', email: 'kabir@example.com', joinedAt: '2025-02-12T10:00:00.000Z' }],
  },
  {
    _id: 'group-3',
    name: 'Open Source Circle',
    description: 'Contribute to OSS and improve collaboration skills.',
    visibility: 'public',
    createdBy: { _id: 'owner-3', name: 'Maya', email: 'maya@example.com' },
    createdAt: '2025-03-01T12:00:00.000Z',
    members: [{ id: 'm-4', name: 'Dev', email: 'dev@example.com', joinedAt: '2025-03-02T12:00:00.000Z' }],
  },
];

let notifications: DemoNotification[] = [
  {
    _id: 'notif-1',
    type: 'deadline_reminder',
    title: 'Goal deadline approaching',
    message: 'Your goal "Build React Dashboard" is due in 5 days.',
    read: false,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    goalId: {
      _id: 'goal-1',
      title: 'Build React Dashboard',
      deadline: goals[0].deadline,
    },
  },
  {
    _id: 'notif-2',
    type: 'goal_completed',
    title: 'Nice progress!',
    message: 'You completed 1 todo in your current sprint.',
    read: true,
    createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
  },
];

let teams: DemoTeam[] = [
  {
    _id: 'team-1',
    name: 'CodeTrackr Core',
    description: 'Main feature squad for analytics and goals.',
    members: [
      { _id: demoUser.id, name: demoUser.name },
      { _id: 't1-u2', name: 'Arjun' },
      { _id: 't1-u3', name: 'Nina' },
    ],
  },
  {
    _id: 'team-2',
    name: 'UI Performance Lab',
    description: 'Improving render speed and visual polish.',
    members: [
      { _id: 't2-u1', name: 'Mira' },
      { _id: 't2-u2', name: 'Omar' },
    ],
  },
];

const analyticsDaily = [
  { day: 'Mon', hours: 3.4 },
  { day: 'Tue', hours: 4.2 },
  { day: 'Wed', hours: 2.8 },
  { day: 'Thu', hours: 5.1 },
  { day: 'Fri', hours: 4.7 },
  { day: 'Sat', hours: 2.3 },
  { day: 'Sun', hours: 3.9 },
];

const analyticsWeekly = [
  { day: 'W1', hours: 18.4 },
  { day: 'W2', hours: 21.3 },
  { day: 'W3', hours: 19.8 },
  { day: 'W4', hours: 23.6 },
];

const languageBreakdown = [
  { _id: 'TypeScript', hours: 18.5 },
  { _id: 'JavaScript', hours: 11.2 },
  { _id: 'CSS', hours: 6.1 },
  { _id: 'Python', hours: 4.7 },
];

const leaderboardData = [
  {
    rank: 1,
    userId: 'l-1',
    name: 'Ava',
    email: 'ava@example.com',
    totalHours: 46.2,
    totalLinesAdded: 11234,
    totalLinesRemoved: 2710,
    codeChanges: 13944,
    netCodeChanges: 8524,
    projectCount: 4,
    commits: 37,
    commitScore: 95,
    speed: 9.4,
    quality: 9.1,
    engagement: 8.8,
    impact: 9.3,
    overall: 9.15,
  },
  {
    rank: 2,
    userId: demoUser.id,
    name: demoUser.name,
    email: demoUser.email,
    totalHours: 38.7,
    totalLinesAdded: 9322,
    totalLinesRemoved: 2104,
    codeChanges: 11426,
    netCodeChanges: 7218,
    projectCount: 3,
    commits: 30,
    commitScore: 88,
    speed: 8.9,
    quality: 8.7,
    engagement: 8.5,
    impact: 8.8,
    overall: 8.72,
  },
  {
    rank: 3,
    userId: 'l-3',
    name: 'Riya',
    email: 'riya@example.com',
    totalHours: 33.4,
    totalLinesAdded: 7800,
    totalLinesRemoved: 1900,
    codeChanges: 9700,
    netCodeChanges: 5900,
    projectCount: 3,
    commits: 24,
    commitScore: 84,
    speed: 8.2,
    quality: 8.6,
    engagement: 8.1,
    impact: 8.3,
    overall: 8.3,
  },
];

const json = (payload: unknown, status = 200): Response =>
  new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const getPath = (url: URL) => url.pathname;

const parseBody = async (init?: RequestInit): Promise<Record<string, any>> => {
  if (!init?.body || typeof init.body !== 'string') return {};
  try {
    return JSON.parse(init.body);
  } catch {
    return {};
  }
};

const extractId = (path: string, marker: string) => {
  const idx = path.indexOf(marker);
  if (idx < 0) return '';
  return path.slice(idx + marker.length).split('/')[0];
};

const buildGroupLeaderboard = (group: DemoGroup) =>
  group.members.map((member, index) => ({
    rank: index + 1,
    userId: member.id,
    userName: member.name,
    email: member.email,
    codingHours: Number((24 - index * 3.2).toFixed(1)),
    totalLinesAdded: 1000 + index * 240,
  }));

export function installDemoMockBackend() {
  const globalWindow = window as Window & {
    __CODETRACKR_DEMO_MOCK_INSTALLED__?: boolean;
  };

  if (globalWindow.__CODETRACKR_DEMO_MOCK_INSTALLED__) {
    return;
  }

  globalWindow.__CODETRACKR_DEMO_MOCK_INSTALLED__ = true;
  const nativeFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const requestUrl = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    const url = new URL(requestUrl, window.location.origin);

    if (url.hostname !== 'localhost' || url.port !== '5050') {
      return nativeFetch(input, init);
    }

    const path = getPath(url);
    const method = (init?.method || 'GET').toUpperCase();

    if (path === '/auth/current-user' && method === 'GET') {
      return json({ user: demoUser });
    }

    if (path === '/auth/logout' && method === 'POST') {
      return json({ success: true });
    }

    if (path.startsWith('/api/analytics/weekly/') && method === 'GET') {
      return json({
        totalHours: 83.1,
        projectCount: 6,
        totalLinesAdded: 21400,
        streakDays: 14,
        dailyActivity: analyticsWeekly,
        languageBreakdown,
      });
    }

    if (path.startsWith('/api/analytics/') && method === 'GET') {
      return json({
        totalHours: 26.4,
        projectCount: 4,
        totalLinesAdded: 6400,
        streakDays: 7,
        dailyActivity: analyticsDaily,
        languageBreakdown,
      });
    }

    if (path === '/api/leaderboard' && method === 'GET') {
      return json(leaderboardData);
    }

    if (path === '/api/goals' && method === 'GET') {
      return json(goals);
    }

    if (path === '/api/goals/create' && method === 'POST') {
      const body = await parseBody(init);
      const newGoal: DemoGoal = {
        _id: `goal-${Date.now()}`,
        title: body.title || 'Untitled Goal',
        description: body.description || '',
        targetHours: Number(body.targetHours) || 1,
        techStack: body.techStack || 'General',
        deadline: body.deadline ? new Date(body.deadline).toISOString() : new Date().toISOString(),
        todos: [],
      };
      goals = [newGoal, ...goals];
      return json({ success: true, goal: newGoal }, 201);
    }

    if (path === '/api/groups/my-groups' && method === 'GET') {
      return json({ groups: groups.filter((group) => group.members.some((member) => member.id === demoUser.id)) });
    }

    if (path === '/api/groups/discover' && method === 'GET') {
      const search = (url.searchParams.get('search') || '').toLowerCase();
      const notJoined = groups.filter((group) => !group.members.some((member) => member.id === demoUser.id));
      const filtered = search ? notJoined.filter((group) => group.name.toLowerCase().includes(search)) : notJoined;
      return json({ groups: filtered });
    }

    if (path === '/api/groups/create' && method === 'POST') {
      const body = await parseBody(init);
      const newGroup: DemoGroup = {
        _id: `group-${Date.now()}`,
        name: body.groupName || 'Untitled Group',
        description: body.groupDescription || '',
        visibility: body.visibility === 'private' ? 'private' : 'public',
        createdBy: { _id: demoUser.id, name: demoUser.name, email: demoUser.email },
        createdAt: new Date().toISOString(),
        members: [{ id: demoUser.id, name: demoUser.name, email: demoUser.email, joinedAt: new Date().toISOString() }],
      };
      groups = [newGroup, ...groups];
      return json({ message: 'Group created', group: newGroup }, 201);
    }

    if (path.includes('/details') && path.startsWith('/api/groups/') && method === 'GET') {
      const groupId = extractId(path, '/api/groups/');
      const group = groups.find((entry) => entry._id === groupId);
      if (!group) return json({ message: 'Group not found' }, 404);
      return json({
        group: {
          _id: group._id,
          name: group.name,
          description: group.description,
          visibility: group.visibility,
          createdBy: group.createdBy,
          createdAt: group.createdAt,
        },
        members: group.members,
        leaderboard: buildGroupLeaderboard(group),
      });
    }

    if (path.endsWith('/join') && path.startsWith('/api/groups/') && method === 'POST') {
      const groupId = extractId(path, '/api/groups/');
      groups = groups.map((group) => {
        if (group._id !== groupId) return group;
        if (group.members.some((member) => member.id === demoUser.id)) return group;
        return {
          ...group,
          members: [...group.members, { id: demoUser.id, name: demoUser.name, email: demoUser.email, joinedAt: new Date().toISOString() }],
        };
      });
      return json({ message: 'Joined group' });
    }

    if (path.endsWith('/leave') && path.startsWith('/api/groups/') && method === 'POST') {
      const groupId = extractId(path, '/api/groups/');
      groups = groups.map((group) => {
        if (group._id !== groupId) return group;
        return {
          ...group,
          members: group.members.filter((member) => member.id !== demoUser.id),
        };
      });
      return json({ message: 'Left group' });
    }

    if (path === '/api/user/profile' && method === 'GET') {
      return json({
        success: true,
        user: {
          name: demoUser.name,
          email: demoUser.email,
          profilePictureUrl: demoUser.profilePictureUrl,
          apiKey: demoUser.apiKey,
          createdAt: demoUser.createdAt,
        },
      });
    }

    if (path === '/api/user/regenerate-api-key' && method === 'POST') {
      demoUser.apiKey = `demo_ck_${Math.random().toString(36).slice(2, 22)}`;
      return json({ success: true, apiKey: demoUser.apiKey });
    }

    if (path === '/api/user/complete-onboarding' && method === 'POST') {
      return json({ success: true });
    }

    if (path === '/api/notifications' && method === 'GET') {
      return json(notifications);
    }

    if (path === '/api/notifications/unread-count' && method === 'GET') {
      return json({ count: notifications.filter((notification) => !notification.read).length });
    }

    if (path.endsWith('/mark-all-read') && method === 'PATCH') {
      notifications = notifications.map((notification) => ({ ...notification, read: true }));
      return json({ success: true });
    }

    if (path.endsWith('/read') && path.startsWith('/api/notifications/') && method === 'PATCH') {
      const id = extractId(path, '/api/notifications/');
      notifications = notifications.map((notification) =>
        notification._id === id ? { ...notification, read: true } : notification,
      );
      return json({ success: true });
    }

    if (path.startsWith('/api/notifications/') && method === 'DELETE') {
      const id = extractId(path, '/api/notifications/');
      notifications = notifications.filter((notification) => notification._id !== id);
      return json({ success: true });
    }

    if (path === '/api/teams' && method === 'GET') {
      return json(teams);
    }

    if (path === '/api/teams/create' && method === 'POST') {
      const body = await parseBody(init);
      const team: DemoTeam = {
        _id: `team-${Date.now()}`,
        name: body.name || 'Untitled Team',
        description: body.description || '',
        members: [{ _id: demoUser.id, name: demoUser.name }],
      };
      teams = [team, ...teams];
      return json(team, 201);
    }

    return json({ message: `No demo route for ${method} ${path}` }, 404);
  };
}
