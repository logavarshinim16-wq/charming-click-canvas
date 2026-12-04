import { useSyncExternalStore } from "react";

export interface Amendment {
  id: string;
  provisionId: string;
  text: string;
  appliedAt: string;
  newConflicts: string[];
  affected: string[];
}

let amendments: Amendment[] = [];
const listeners = new Set<() => void>();
const empty: Amendment[] = [];

export function addAmendment(a: Amendment) {
  amendments = [a, ...amendments];
  listeners.forEach((l) => l());
}

export function useAmendments() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => amendments,
    () => empty,
  );
}

// Rule-based demo of re-evaluation; a real backend would rerun the agent pipeline.
export function simulateAmendment(provisionId: string, text: string) {
  const t = text.toLowerCase();
  const newConflicts: string[] = [];
  const affected: string[] = [];
  if (/(prohibit|ban|shall not).*(transfer|outside)|localis|localiz|stored only/.test(t)) {
    newConflicts.push("Hypothetical localisation mandate creates direct tension with remote audit access and § 2713 disclosure.");
    affected.push("Regional data storage", "Privacy-preserving audit access");
  }
  if (/hour|day|notif/.test(t)) {
    newConflicts.push("Changed notification timing may shift the breach response clock.");
    affected.push("Breach detection & notification");
  }
  if (/eras|delet|retain|retention/.test(t)) {
    newConflicts.push("Changed retention or erasure terms may interact with legal-hold logic.");
    affected.push("Erasure pipeline with legal holds");
  }
  if (/encrypt|key/.test(t)) affected.push("Customer-held encryption keys");
  if (/access|audit/.test(t)) affected.push("Role-based access control", "Immutable audit logs");
  return { provisionId, newConflicts, affected: [...new Set(affected)] };
}
