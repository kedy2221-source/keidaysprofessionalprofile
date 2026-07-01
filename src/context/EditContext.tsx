import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { defaultContent, type SiteContent } from '@/data/defaultContent';

const STORAGE_KEY = 'keiday-portfolio-content';
const ADMIN_PASSWORD = 'adf-keiday-2026'; // Change this after first login

interface EditContextType {
  content: SiteContent;
  isEditMode: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  updateHero: (field: string, value: string) => void;
  updateHeroStat: (index: number, field: string, value: string) => void;
  updateAbout: (field: string, value: string) => void;
  updateAboutCompetency: (index: number, value: string) => void;
  updateExperience: (index: number, field: string, value: string) => void;
  updateExperienceBullet: (expIndex: number, bulletIndex: number, value: string) => void;
  addExperienceBullet: (expIndex: number) => void;
  removeExperienceBullet: (expIndex: number, bulletIndex: number) => void;
  updateEducation: (index: number, field: string, value: string) => void;
  updateEducationDetail: (index: number, detailIndex: number, value: string) => void;
  updateCertification: (index: number, field: string, value: string) => void;
  updateResearch: (field: string, value: string) => void;
  updateResearchInterest: (index: number, value: string) => void;
  updateTeachingInterest: (index: number, value: string) => void;
  updateSkill: (index: number, value: string) => void;
  updateLanguage: (index: number, field: string, value: string) => void;
  updateResearchMethod: (index: number, value: string) => void;
  updateKimiProject: (index: number, field: string, value: string) => void;
  updateKimiProjectTag: (index: number, tagIndex: number, value: string) => void;
  updateContact: (field: string, value: string) => void;
  updateProfilePhoto: (url: string) => void;
  resetToDefaults: () => void;
  saveToStorage: () => void;
  hasChanges: boolean;
}

const EditContext = createContext<EditContextType | undefined>(undefined);

function loadFromStorage(): SiteContent | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as SiteContent;
  } catch {
    // ignore parse errors
  }
  return null;
}

export function EditProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    return loadFromStorage() || defaultContent;
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    const stored = loadFromStorage();
    if (stored) {
      setHasChanges(JSON.stringify(stored) !== JSON.stringify(defaultContent));
    }
  }, []);

  const login = useCallback((password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsEditMode(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsEditMode(false);
  }, []);

  const saveToStorage = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    setHasChanges(true);
  }, [content]);

  const resetToDefaults = useCallback(() => {
    if (window.confirm('Are you sure you want to reset all content to defaults? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      setContent(defaultContent);
      setHasChanges(false);
    }
  }, []);

  // Generic update helpers
  const setAndMark = useCallback((updater: (prev: SiteContent) => SiteContent) => {
    setContent(prev => {
      const next = updater(prev);
      // Auto-save to localStorage on every change
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    setHasChanges(true);
  }, []);

  const updateHero = useCallback((field: string, value: string) => {
    setAndMark(prev => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  }, [setAndMark]);

  const updateHeroStat = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const stats = [...prev.hero.stats];
      stats[index] = { ...stats[index], [field]: value };
      return { ...prev, hero: { ...prev.hero, stats } };
    });
  }, [setAndMark]);

  const updateAbout = useCallback((field: string, value: string) => {
    setAndMark(prev => ({ ...prev, about: { ...prev.about, [field]: value } }));
  }, [setAndMark]);

  const updateAboutCompetency = useCallback((index: number, value: string) => {
    setAndMark(prev => {
      const comps = [...prev.about.coreCompetencies];
      comps[index] = value;
      return { ...prev, about: { ...prev.about, coreCompetencies: comps } };
    });
  }, [setAndMark]);

  const updateExperience = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const exp = [...prev.experience];
      exp[index] = { ...exp[index], [field]: value };
      return { ...prev, experience: exp };
    });
  }, [setAndMark]);

  const updateExperienceBullet = useCallback((expIndex: number, bulletIndex: number, value: string) => {
    setAndMark(prev => {
      const exp = [...prev.experience];
      const bullets = [...exp[expIndex].bullets];
      bullets[bulletIndex] = value;
      exp[expIndex] = { ...exp[expIndex], bullets };
      return { ...prev, experience: exp };
    });
  }, [setAndMark]);

  const addExperienceBullet = useCallback((expIndex: number) => {
    setAndMark(prev => {
      const exp = [...prev.experience];
      const bullets = [...exp[expIndex].bullets, 'New bullet point'];
      exp[expIndex] = { ...exp[expIndex], bullets };
      return { ...prev, experience: exp };
    });
  }, [setAndMark]);

  const removeExperienceBullet = useCallback((expIndex: number, bulletIndex: number) => {
    setAndMark(prev => {
      const exp = [...prev.experience];
      const bullets = exp[expIndex].bullets.filter((_, i) => i !== bulletIndex);
      exp[expIndex] = { ...exp[expIndex], bullets };
      return { ...prev, experience: exp };
    });
  }, [setAndMark]);

  const updateEducation = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const edu = [...prev.education];
      edu[index] = { ...edu[index], [field]: value };
      return { ...prev, education: edu };
    });
  }, [setAndMark]);

  const updateEducationDetail = useCallback((index: number, detailIndex: number, value: string) => {
    setAndMark(prev => {
      const edu = [...prev.education];
      const details = [...edu[index].details];
      details[detailIndex] = value;
      edu[index] = { ...edu[index], details };
      return { ...prev, education: edu };
    });
  }, [setAndMark]);

  const updateCertification = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const certs = [...prev.certifications];
      certs[index] = { ...certs[index], [field]: value };
      return { ...prev, certifications: certs };
    });
  }, [setAndMark]);

  const updateResearch = useCallback((field: string, value: string) => {
    setAndMark(prev => ({ ...prev, research: { ...prev.research, [field]: value } }));
  }, [setAndMark]);

  const updateResearchInterest = useCallback((index: number, value: string) => {
    setAndMark(prev => {
      const ri = [...prev.research.researchInterests];
      ri[index] = value;
      return { ...prev, research: { ...prev.research, researchInterests: ri } };
    });
  }, [setAndMark]);

  const updateTeachingInterest = useCallback((index: number, value: string) => {
    setAndMark(prev => {
      const ti = [...prev.research.teachingInterests];
      ti[index] = value;
      return { ...prev, research: { ...prev.research, teachingInterests: ti } };
    });
  }, [setAndMark]);

  const updateSkill = useCallback((index: number, value: string) => {
    setAndMark(prev => {
      const skills = [...prev.skills.technicalSkills];
      skills[index] = value;
      return { ...prev, skills: { ...prev.skills, technicalSkills: skills } };
    });
  }, [setAndMark]);

  const updateLanguage = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const langs = [...prev.skills.languages];
      langs[index] = { ...langs[index], [field]: value };
      return { ...prev, skills: { ...prev.skills, languages: langs } };
    });
  }, [setAndMark]);

  const updateResearchMethod = useCallback((index: number, value: string) => {
    setAndMark(prev => {
      const rm = [...prev.skills.researchMethods];
      rm[index] = value;
      return { ...prev, skills: { ...prev.skills, researchMethods: rm } };
    });
  }, [setAndMark]);

  const updateKimiProject = useCallback((index: number, field: string, value: string) => {
    setAndMark(prev => {
      const kp = [...prev.kimiPortfolio];
      kp[index] = { ...kp[index], [field]: value };
      return { ...prev, kimiPortfolio: kp };
    });
  }, [setAndMark]);

  const updateKimiProjectTag = useCallback((index: number, tagIndex: number, value: string) => {
    setAndMark(prev => {
      const kp = [...prev.kimiPortfolio];
      const tags = [...kp[index].tags];
      tags[tagIndex] = value;
      kp[index] = { ...kp[index], tags };
      return { ...prev, kimiPortfolio: kp };
    });
  }, [setAndMark]);

  const updateContact = useCallback((field: string, value: string) => {
    setAndMark(prev => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  }, [setAndMark]);

  const updateProfilePhoto = useCallback((url: string) => {
    setAndMark(prev => ({ ...prev, hero: { ...prev.hero, profilePhoto: url } }));
  }, [setAndMark]);

  return (
    <EditContext.Provider
      value={{
        content,
        isEditMode,
        login,
        logout,
        updateHero,
        updateHeroStat,
        updateAbout,
        updateAboutCompetency,
        updateExperience,
        updateExperienceBullet,
        addExperienceBullet,
        removeExperienceBullet,
        updateEducation,
        updateEducationDetail,
        updateCertification,
        updateResearch,
        updateResearchInterest,
        updateTeachingInterest,
        updateSkill,
        updateLanguage,
        updateResearchMethod,
        updateKimiProject,
        updateKimiProjectTag,
        updateContact,
        updateProfilePhoto,
        resetToDefaults,
        saveToStorage,
        hasChanges,
      }}
    >
      {children}
    </EditContext.Provider>
  );
}

export function useEdit() {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error('useEdit must be used within EditProvider');
  return ctx;
}
