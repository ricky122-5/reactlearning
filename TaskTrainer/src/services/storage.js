import AsyncStorage from "@react-native-async-storage/async-storage";
import logger from "../utils/logger";

const QUEUE_KEY = "tasktrainer:queued-mutations";

async function getItem(key) {
  const value = await AsyncStorage.getItem(key);
  if (!value) {
    return null;
  }
  try {
    return JSON.parse(value);
  } catch (error) {
    logger.warn("Failed to parse storage value", { key, error });
    return null;
  }
}

async function setItem(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

async function removeItem(key) {
  await AsyncStorage.removeItem(key);
}

async function addQueuedTaskMutation(mutation) {
  const existing = (await getItem(QUEUE_KEY)) ?? [];
  existing.push({ ...mutation, createdAt: Date.now() });
  await setItem(QUEUE_KEY, existing);
}

async function getQueuedTaskMutations() {
  return (await getItem(QUEUE_KEY)) ?? [];
}

async function clearQueuedTaskMutations() {
  await removeItem(QUEUE_KEY);
}

export default {
  getItem,
  setItem,
  removeItem,
  addQueuedTaskMutation,
  getQueuedTaskMutations,
  clearQueuedTaskMutations,
};
