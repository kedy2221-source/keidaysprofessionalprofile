import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEdit } from '@/context/EditContext';
import {
  Lock, Unlock, Save, RotateCcw, LogOut, User, Mail, Phone, MapPin,
  Briefcase, GraduationCap, Award, FileText, Code, Sparkles, Globe,
  ChevronDown, ChevronUp, Plus, Trash2, Check, AlertCircle
} from 'lucide-react';

const TABS = [
  { id: 'hero', label: 'Hero & Photo', icon: User },
  { id: 'about', label: 'About', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education & Certs', icon: GraduationCap },
  { id: 'research', label: 'Research', icon: Award },
  { id: 'skills', label: 'Skills & Languages', icon: Globe },
  { id: 'portfolio', label: 'Kimi K Portfolio', icon: Sparkles },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Admin() {
  const navigate = useNavigate();
  const ctx = useEdit();
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('hero');
  const [expandedExp, setExpandedExp] = useState<number | null>(null);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    if (ctx.isEditMode) {
      document.body.style.overflow = 'auto';
    }
  }, [ctx.isEditMode]);

  const handleLogin = () => {
    if (ctx.login(password)) {
      setLoginError('');
    } else {
      setLoginError('Incorrect password. Try again.');
    }
  };

  const handleSave = () => {
    ctx.saveToStorage();
    setSaveMsg('All changes saved successfully!');
    setTimeout(() => setSaveMsg(''), 3000);
  };

  if (!ctx.isEditMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-adf-black px-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-adf-gold/10 flex items-center justify-center">
              <Lock className="w-8 h-8 text-adf-gold" />
            </div>
            <h1 className="text-2xl font-bold text-white font-display">Owner Login</h1>
            <p className="text-white/50 mt-2 font-body">Enter your password to edit website content</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-2 font-body">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:border-adf-gold focus:outline-none font-body"
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              {loginError && (
                <div className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{loginError}</span>
                </div>
              )}
              <button
                onClick={handleLogin}
                className="w-full py-3 bg-adf-gold text-adf-black font-semibold rounded-lg hover:bg-adf-gold-light transition-colors font-body"
              >
                <Unlock className="w-4 h-4 inline mr-2" />
                Login
              </button>
            </div>
          </div>

          <div className="text-center mt-6">
            <button onClick={() => navigate('/')} className="text-adf-gold text-sm hover:underline font-body">
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { content } = ctx;
  const TabIcon = TABS.find(t => t.id === activeTab)?.icon || User;

  return (
    <div className="min-h-screen bg-adf-black pt-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-[100] bg-adf-black/95 backdrop-blur-xl border-b border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-adf-gold flex items-center justify-center">
              <span className="text-adf-black font-bold text-sm font-display">KA</span>
            </div>
            <span className="font-display font-semibold text-white text-sm">Content Editor</span>
          </div>
          <div className="flex items-center gap-3">
            {saveMsg && (
              <span className="text-adf-green text-sm flex items-center gap-1 font-body">
                <Check className="w-4 h-4" /> {saveMsg}
              </span>
            )}
            {ctx.hasChanges && (
              <span className="text-adf-gold text-xs px-2 py-1 bg-adf-gold/10 rounded font-body">Unsaved changes</span>
            )}
            <button onClick={handleSave} className="px-4 py-2 bg-adf-gold text-adf-black text-sm font-semibold rounded-lg hover:bg-adf-gold-light transition-colors flex items-center gap-1 font-body">
              <Save className="w-4 h-4" /> Save
            </button>
            <button onClick={() => { ctx.resetToDefaults(); setSaveMsg('Reset to defaults'); }} className="px-4 py-2 bg-white/5 text-white/70 text-sm rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1 font-body">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button onClick={() => { ctx.logout(); navigate('/'); }} className="px-4 py-2 bg-red-500/10 text-red-400 text-sm rounded-lg hover:bg-red-500/20 transition-colors flex items-center gap-1 font-body">
              <LogOut className="w-4 h-4" /> Exit
            </button>
          </div>
        </div>
      </div>

      <div className="w-full px-6 md:px-12 lg:px-20 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="space-y-1 sticky top-24">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all font-body text-left ${
                      activeTab === tab.id
                        ? 'bg-adf-gold/10 text-adf-gold border border-adf-gold/30'
                        : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-white/10 mt-4">
                <a href="/" target="_blank" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all font-body">
                  <Code className="w-4 h-4" />
                  View Website
                </a>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <TabIcon className="w-6 h-6 text-adf-gold" />
              <h2 className="text-2xl font-bold text-white font-display">{TABS.find(t => t.id === activeTab)?.label}</h2>
            </div>

            {/* ─── HERO TAB ─── */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Profile Photo</h3>
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-adf-gold/30">
                      <img src={content.hero.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm text-white/60 mb-2 font-body">Photo URL</label>
                      <input
                        type="text"
                        value={content.hero.profilePhoto}
                        onChange={(e) => ctx.updateProfilePhoto(e.target.value)}
                        className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                      />
                      <p className="text-white/30 text-xs mt-1 font-body">Upload a new image to /public/ folder and enter the path (e.g., /new-photo.jpg)</p>
                    </div>
                  </div>
                </div>

                {[
                  { field: 'name', label: 'Full Name' },
                  { field: 'location', label: 'Location' },
                  { field: 'availability', label: 'Availability Text' },
                ].map(({ field, label }) => (
                  <div key={field} className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <label className="block text-sm text-white/60 mb-2 font-body">{label}</label>
                    <input
                      type="text"
                      value={content.hero[field as keyof typeof content.hero] as string}
                      onChange={(e) => ctx.updateHero(field, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                    />
                  </div>
                ))}

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <label className="block text-sm text-white/60 mb-2 font-body">Main Tagline</label>
                  <textarea
                    value={content.hero.tagline}
                    onChange={(e) => ctx.updateHero('tagline', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                  />
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <label className="block text-sm text-white/60 mb-2 font-body">Description Line 1</label>
                  <textarea
                    value={content.hero.description}
                    onChange={(e) => ctx.updateHero('description', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                  />
                  <label className="block text-sm text-white/60 mb-2 mt-4 font-body">Description Line 2</label>
                  <input
                    type="text"
                    value={content.hero.description2}
                    onChange={(e) => ctx.updateHero('description2', e.target.value)}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                  />
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {content.hero.stats.map((stat, i) => (
                      <div key={i} className="flex gap-3">
                        <div>
                          <label className="block text-xs text-white/50 mb-1 font-body">Value</label>
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) => ctx.updateHeroStat(i, 'value', e.target.value)}
                            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs text-white/50 mb-1 font-body">Label</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => ctx.updateHeroStat(i, 'label', e.target.value)}
                            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ─── ABOUT TAB ─── */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                {[
                  { field: 'subtitle', label: 'Section Subtitle' },
                  { field: 'title', label: 'Title' },
                ].map(({ field, label }) => (
                  <div key={field} className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <label className="block text-sm text-white/60 mb-2 font-body">{label}</label>
                    <input
                      type="text"
                      value={content.about[field as keyof typeof content.about] as string}
                      onChange={(e) => ctx.updateAbout(field, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                    />
                  </div>
                ))}
                {[
                  { field: 'paragraph1', label: 'Paragraph 1', rows: 4 },
                  { field: 'paragraph2', label: 'Paragraph 2', rows: 4 },
                ].map(({ field, label, rows }) => (
                  <div key={field} className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <label className="block text-sm text-white/60 mb-2 font-body">{label}</label>
                    <textarea
                      value={content.about[field as keyof typeof content.about] as string}
                      onChange={(e) => ctx.updateAbout(field, e.target.value)}
                      rows={rows}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                    />
                  </div>
                ))}
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Core Competencies</h3>
                  {content.about.coreCompetencies.map((comp, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={comp}
                        onChange={(e) => ctx.updateAboutCompetency(i, e.target.value)}
                        className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ─── EXPERIENCE TAB ─── */}
            {activeTab === 'experience' && (
              <div className="space-y-4">
                {content.experience.map((exp, i) => (
                  <div key={exp.id} className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                    <button
                      onClick={() => setExpandedExp(expandedExp === i ? null : i)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                    >
                      <div>
                        <h3 className="text-white font-semibold font-display">{exp.role}</h3>
                        <p className="text-adf-gold text-sm font-body">{exp.org}</p>
                      </div>
                      {expandedExp === i ? <ChevronUp className="w-5 h-5 text-white/50" /> : <ChevronDown className="w-5 h-5 text-white/50" />}
                    </button>
                    {expandedExp === i && (
                      <div className="px-5 pb-5 space-y-3 border-t border-white/10 pt-4">
                        {[
                          { field: 'role', label: 'Role Title' },
                          { field: 'org', label: 'Organization' },
                          { field: 'location', label: 'Location' },
                          { field: 'period', label: 'Period' },
                          { field: 'type', label: 'Employment Type' },
                        ].map(({ field, label }) => (
                          <div key={field}>
                            <label className="block text-xs text-white/50 mb-1 font-body">{label}</label>
                            <input
                              type="text"
                              value={exp[field as keyof typeof exp] as string}
                              onChange={(e) => ctx.updateExperience(i, field, e.target.value)}
                              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                            />
                          </div>
                        ))}
                        <div>
                          <label className="block text-xs text-white/50 mb-1 font-body">Bullet Points</label>
                          {exp.bullets.map((bullet, bi) => (
                            <div key={bi} className="flex gap-2 mb-2">
                              <textarea
                                value={bullet}
                                onChange={(e) => ctx.updateExperienceBullet(i, bi, e.target.value)}
                                rows={2}
                                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                              />
                              <button onClick={() => ctx.removeExperienceBullet(i, bi)} className="px-2 py-2 text-red-400 hover:text-red-300">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <button onClick={() => ctx.addExperienceBullet(i)} className="text-adf-gold text-sm flex items-center gap-1 mt-1 font-body hover:underline">
                            <Plus className="w-4 h-4" /> Add bullet
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ─── EDUCATION TAB ─── */}
            {activeTab === 'education' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white font-display">Education</h3>
                {content.education.map((edu, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-3">
                    {[
                      { field: 'degree', label: 'Degree' },
                      { field: 'school', label: 'School' },
                      { field: 'location', label: 'Location' },
                      { field: 'period', label: 'Period' },
                    ].map(({ field, label }) => (
                      <div key={field}>
                        <label className="block text-xs text-white/50 mb-1 font-body">{label}</label>
                        <input
                          type="text"
                          value={edu[field as keyof typeof edu] as string || ''}
                          onChange={(e) => ctx.updateEducation(i, field, e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs text-white/50 mb-1 font-body">GPA</label>
                      <input
                        type="text"
                        value={edu.gpa || ''}
                        onChange={(e) => ctx.updateEducation(i, 'gpa', e.target.value)}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        placeholder="Leave empty if N/A"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 mb-1 font-body">Details</label>
                      {edu.details.map((detail, di) => (
                        <input
                          key={di}
                          type="text"
                          value={detail}
                          onChange={(e) => ctx.updateEducationDetail(i, di, e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                        />
                      ))}
                    </div>
                  </div>
                ))}

                <h3 className="text-lg font-semibold text-white mt-8 font-display">Certifications</h3>
                {content.certifications.map((cert, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-3">
                    {[
                      { field: 'name', label: 'Certification Name' },
                      { field: 'issuer', label: 'Issuer' },
                      { field: 'year', label: 'Year' },
                      { field: 'desc', label: 'Description' },
                    ].map(({ field, label }) => (
                      <div key={field}>
                        <label className="block text-xs text-white/50 mb-1 font-body">{label}</label>
                        <input
                          type="text"
                          value={cert[field as keyof typeof cert]}
                          onChange={(e) => ctx.updateCertification(i, field, e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* ─── RESEARCH TAB ─── */}
            {activeTab === 'research' && (
              <div className="space-y-6">
                {[
                  { field: 'publicationTitle', label: 'Publication Title', rows: 3 },
                  { field: 'publicationMeta', label: 'Publication Metadata', rows: 1 },
                  { field: 'publicationPresented', label: 'Presentation Info', rows: 2 },
                ].map(({ field, label, rows }) => (
                  <div key={field} className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <label className="block text-sm text-white/60 mb-2 font-body">{label}</label>
                    <textarea
                      value={content.research[field as keyof typeof content.research] as string}
                      onChange={(e) => ctx.updateResearch(field, e.target.value)}
                      rows={rows}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                    />
                  </div>
                ))}

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Research Interests</h3>
                  {content.research.researchInterests.map((ri, i) => (
                    <input
                      key={i}
                      type="text"
                      value={ri}
                      onChange={(e) => ctx.updateResearchInterest(i, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                    />
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Teaching Interests</h3>
                  {content.research.teachingInterests.map((ti, i) => (
                    <input
                      key={i}
                      type="text"
                      value={ti}
                      onChange={(e) => ctx.updateTeachingInterest(i, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* ─── SKILLS TAB ─── */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Technical Skills</h3>
                  {content.skills.technicalSkills.map((skill, i) => (
                    <input
                      key={i}
                      type="text"
                      value={skill}
                      onChange={(e) => ctx.updateSkill(i, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                    />
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Languages</h3>
                  {content.skills.languages.map((lang, i) => (
                    <div key={i} className="flex gap-3 mb-2">
                      <input
                        type="text"
                        value={lang.name}
                        onChange={(e) => ctx.updateLanguage(i, 'name', e.target.value)}
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        placeholder="Language name"
                      />
                      <input
                        type="text"
                        value={lang.level}
                        onChange={(e) => ctx.updateLanguage(i, 'level', e.target.value)}
                        className="w-32 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        placeholder="Level"
                      />
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4 font-display">Research Methods</h3>
                  {content.skills.researchMethods.map((rm, i) => (
                    <input
                      key={i}
                      type="text"
                      value={rm}
                      onChange={(e) => ctx.updateResearchMethod(i, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* ─── PORTFOLIO TAB ─── */}
            {activeTab === 'portfolio' && (
              <div className="space-y-4">
                {content.kimiPortfolio.map((project, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-3">
                    <h3 className="text-white font-semibold font-display">Project {i + 1}</h3>
                    {[
                      { field: 'title', label: 'Project Title' },
                      { field: 'url', label: 'URL' },
                    ].map(({ field, label }) => (
                      <div key={field}>
                        <label className="block text-xs text-white/50 mb-1 font-body">{label}</label>
                        <input
                          type="text"
                          value={project[field as keyof typeof project] as string}
                          onChange={(e) => ctx.updateKimiProject(i, field, e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs text-white/50 mb-1 font-body">Description</label>
                      <textarea
                        value={project.description}
                        onChange={(e) => ctx.updateKimiProject(i, 'description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none font-body"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 mb-1 font-body">Tags</label>
                      {project.tags.map((tag, ti) => (
                        <input
                          key={ti}
                          type="text"
                          value={tag}
                          onChange={(e) => ctx.updateKimiProjectTag(i, ti, e.target.value)}
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-adf-gold focus:outline-none mb-2 font-body"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ─── CONTACT TAB ─── */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                {[
                  { field: 'email', label: 'Email', icon: Mail },
                  { field: 'phone', label: 'Phone', icon: Phone },
                  { field: 'location', label: 'Location', icon: MapPin },
                  { field: 'linkedin', label: 'LinkedIn URL', icon: Code },
                  { field: 'heading', label: 'Heading' },
                ].map(({ field, label }) => (
                  <div key={field} className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <label className="block text-sm text-white/60 mb-2 font-body">{label}</label>
                    <input
                      type="text"
                      value={content.contact[field as keyof typeof content.contact] as string}
                      onChange={(e) => ctx.updateContact(field, e.target.value)}
                      className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                    />
                  </div>
                ))}
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <label className="block text-sm text-white/60 mb-2 font-body">Description</label>
                  <textarea
                    value={content.contact.description}
                    onChange={(e) => ctx.updateContact('description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-adf-gold focus:outline-none font-body"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
