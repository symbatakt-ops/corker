export type StageId = 1 | 2 | 3 | 4 | 5 | 6;

export type SimulationId = "emergency-call" | "dispatcher-dialogue" | "hand-placement" | "compression-rhythm" | "camera-practice";

export type StageStatus = "notStarted" | "inProgress" | "completed";

export type Progress = {
  currentStage: StageId;
  statuses: Record<StageId, StageStatus>;
};

export const STAGE_IDS: StageId[] = [1, 2, 3, 4, 5, 6];
