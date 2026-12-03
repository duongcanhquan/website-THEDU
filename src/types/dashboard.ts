export type DashboardStat = {
  id: string;
  label: string;
  value: string;
  hint: string;
};

export type DashboardActivity = {
  id: string;
  title: string;
  at: string;
};

export type DashboardOverview = {
  stats: DashboardStat[];
  activity: DashboardActivity[];
};
