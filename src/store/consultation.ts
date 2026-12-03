import { create } from "zustand";
import { ConsultationFormat, ConsultationState } from "@/types";
import { getPracticeBySlug } from "@/data/practices";

interface ConsultationActions {
  setPracticeSlug: (slug: string | null) => void;
  setAttorneySlug: (slug: string | "any" | null) => void;
  setFormat: (format: ConsultationFormat) => void;
  setDateISO: (dateISO: string | null) => void;
  setTimeSlot: (timeSlot: string | null) => void;
  setDetails: (details: {
    visitorName?: string;
    visitorEmail?: string;
    topicNote?: string;
  }) => void;
  generatePreviewReference: () => string;
  reset: () => void;
}

const initialState: ConsultationState = {
  practiceSlug: null,
  attorneySlug: null,
  format: "online",
  dateISO: null,
  timeSlot: null,
  durationMinutes: 45,
  visitorName: "",
  visitorEmail: "",
  topicNote: "",
  previewReference: null,
};

export const useConsultationStore = create<
  ConsultationState & ConsultationActions
>((set) => ({
  ...initialState,
  setPracticeSlug: (slug) =>
    set((state) => {
      const practice = slug ? getPracticeBySlug(slug) : undefined;
      return {
        practiceSlug: slug,
        durationMinutes: practice ? practice.consultationDuration : 45,
        // Reset time slot when duration changes
        timeSlot:
          state.practiceSlug !== slug ? null : state.timeSlot,
      };
    }),
  setAttorneySlug: (slug) =>
    set({
      attorneySlug: slug,
      timeSlot: null,
    }),
  setFormat: (format) => set({ format }),
  setDateISO: (dateISO) => set({ dateISO, timeSlot: null }),
  setTimeSlot: (timeSlot) => set({ timeSlot }),
  setDetails: (details) => set((state) => ({ ...state, ...details })),
  generatePreviewReference: () => {
    const ref = `AUR-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date()
      .getFullYear()
      .toString()
      .slice(-2)}`;
    set({ previewReference: ref });
    return ref;
  },
  reset: () => set(initialState),
}));
