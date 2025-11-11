import { useCallback, useEffect, useRef } from "react";

import { useTasks } from "./useTasks";
import storage from "../services/storage";
import taskService from "../services/taskService";
import logger from "../utils/logger";

export default function useTaskSync() {
  const { fetchTasks } = useTasks();
  const hasBootstrapped = useRef(false);

  useEffect(() => {
    if (hasBootstrapped.current) {
      return;
    }

    hasBootstrapped.current = true;
    fetchTasks();
    // TODO: Hydrate with cached tasks before hitting the network.
  }, [fetchTasks]);

  const syncNow = useCallback(async () => {
    try {
      const queued = await storage.getQueuedTaskMutations();
      if (queued.length === 0) {
        return;
      }

      await taskService.flushQueuedMutations(queued);
      await storage.clearQueuedTaskMutations();
      await fetchTasks();
    } catch (error) {
      logger.error("Failed to flush queued mutations", error);
      throw error;
    }
  }, [fetchTasks]);

  return { syncNow };
}
