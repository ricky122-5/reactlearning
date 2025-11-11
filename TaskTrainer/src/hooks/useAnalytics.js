import { useCallback } from "react";

/**
 * Placeholder analytics hook so the scaffold mirrors the production architecture.
 * TODO: Replace with Expo Segment or Supabase logging.
 */
export default function useAnalytics() {
  const initialize = useCallback(async () => {
    // Simulate async setup so the effect chain stays realistic.
    await Promise.resolve();
  }, []);

  const track = useCallback(async (eventName, payload) => {
    // eslint-disable-next-line no-console
    console.log(`[analytics] ${eventName}`, payload);
  }, []);

  return { initialize, track };
}
