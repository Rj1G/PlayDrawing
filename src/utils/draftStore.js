// Unsaved work ko memory me rakhta hai, taaki back jane par kaam na jaye.
const drafts = new Map();
export const draftKey = ({ drawingId, templateId }) =>
  drawingId ? `d:${drawingId}` : templateId ? `t:${templateId}` : 'free';
export const getDraft = (key) => drafts.get(key) || null;
export const setDraft = (key, doc) => drafts.set(key, doc);
export const clearDraft = (key) => drafts.delete(key);
export const clearAllDrafts = () => drafts.clear();
