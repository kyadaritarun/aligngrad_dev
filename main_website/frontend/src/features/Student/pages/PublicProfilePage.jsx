import { useEffect, useState } from 'react';
import { Award, BadgeCheck, Briefcase, Building2, Code2, ExternalLink, FolderGit2, GraduationCap } from 'lucide-react';
import { apiFetch, userMessage } from '../../../services/apiClient';
import { CANDIDATE_URL } from '../../../config';
import ProfileBadges from '../../../components/ProfileBadges';
import { experienceTypeLabel, lines, monthRange, monthYear } from '../profile/profileRules';

const NOT_AVAILABLE = 'This profile isn’t available. The student may have turned sharing off.';

const safeHref = (url) => (/^https?:\/\//i.test(String(url || '').trim()) ? String(url).trim() : null);

function PublicSection({ id, icon: Icon, title, subtitle, children }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 rounded-[18px] border border-[#E1E5F2] bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-0.5">
        <h2 id={id} className="m-0 inline-flex items-center gap-2 text-[18px] font-bold text-[#0E1B3D]">
          <Icon aria-hidden="true" className="size-5 text-[#0167F6]" /> {title}
        </h2>
        {subtitle && <p className="m-0 text-[13.5px] text-[#475373]">{subtitle}</p>}
      </div>
      <div className="flex flex-col divide-y divide-[#E9EDF8]">{children}</div>
    </section>
  );
}

function BulletDescription({ text }) {
  const items = lines(text);
  if (items.length === 0) return null;
  if (items.length === 1) {
    return <p className="m-0 break-words text-[14.5px] leading-relaxed text-[#1B2B55]">{items[0]}</p>;
  }
  return (
    <ul className="m-0 list-disc space-y-1 pl-5 text-[14.5px] leading-relaxed text-[#1B2B55]">
      {items.map((item, idx) => (
        <li key={idx} className="break-words">{item}</li>
      ))}
    </ul>
  );
}

function InstitutionStatusPill({ status }) {
  if (status === 'APPROVED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F5EE] px-2.5 py-0.5 text-[12px] font-bold text-[#0B5E41]">
        <BadgeCheck aria-hidden="true" className="size-3.5" /> Verified Institution Student
      </span>
    );
  }
  if (status === 'REJECTED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0EE] px-2.5 py-0.5 text-[12px] font-bold text-[#B42318]">
        Verification rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF4E6] px-2.5 py-0.5 text-[12px] font-bold text-[#9A5300]">
      Pending verification
    </span>
  );
}

function CertificateList({ items, isInstitution = false }) {
  return items.map((cert, index) => {
    const certUrl = safeHref(cert.link);
    const meta = [
      isInstitution ? cert.institutionName || cert.org : cert.org,
      monthYear(cert.startDate),
      cert.certNumber && `ID ${cert.certNumber}`
    ].filter(Boolean).join(' · ');

    return (
      <div key={index} className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="m-0 text-[15.5px] font-bold text-[#0E1B3D]">{cert.title}</h3>
          {isInstitution && (cert.institutionName || cert.org) && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8EEFF] px-2.5 py-0.5 text-[12px] font-bold text-[#0B3FA8]">
              <Building2 aria-hidden="true" className="size-3" /> {cert.institutionName || cert.org}
            </span>
          )}
          {isInstitution && <InstitutionStatusPill status={cert.verificationStatus} />}
        </div>
        {meta && <p className="m-0 text-[13.5px] text-[#475373]">{meta}</p>}
        {cert.description && (
          <p className="m-0 break-words text-[14.5px] leading-relaxed text-[#1B2B55]">{cert.description}</p>
        )}
        {certUrl && (
          <div className="mt-1">
            <a
              href={certUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0167F6] hover:underline"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" /> View certificate
            </a>
          </div>
        )}
      </div>
    );
  });
}

/**
 * /u/<username>: a student's shareable verified profile (sheet case 9), public. Only what the
 * server sends for it (GET /student/public/:username): name, photo, latest education, bio,
 * badges, passed skills, projects, experience, and certificates / institution certificates.
 */
export default function PublicProfilePage() {
  const [username] = useState(() => decodeURIComponent(window.location.pathname.replace(/^\/u\//, '').split('/')[0] || ''));
  const [state, setState] = useState({ status: 'loading', profile: null, error: '' });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let next;
      try {
        const res = await apiFetch(`/student/public/${encodeURIComponent(username)}`);
        const body = await res.json().catch(() => ({}));
        next = res.ok ? { status: 'ready', profile: body, error: '' } : { status: 'error', profile: null, error: res.status === 404 ? NOT_AVAILABLE : body.error || NOT_AVAILABLE };
      } catch (err) {
        next = { status: 'error', profile: null, error: userMessage(err, 'This profile couldn’t be loaded. Try again in a moment.') };
      }
      if (!cancelled) setState(next);
    })();
    return () => {
      cancelled = true;
    };
  }, [username]);

  const { status, profile } = state;
  const education = profile?.education;
  const projects = Array.isArray(profile?.projects) ? profile.projects : [];
  const experience = Array.isArray(profile?.experience) ? profile.experience : [];
  const certificates = Array.isArray(profile?.certificates) ? profile.certificates : [];
  const generalCerts = certificates.filter((c) => c?.certType !== 'institution');
  const institutionCerts = certificates.filter((c) => c?.certType === 'institution');
  const signUp = `${CANDIDATE_URL || window.location.origin}/candidate/signup`;

  return (
    <main className="min-h-screen bg-[#F4F6FE] px-4 py-10">
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-5">
        <span className="text-[15px] font-bold tracking-tight text-[#0E1B3D]">AlignGrad · Verified profile</span>

        {status === 'loading' && <p className="m-0 text-[15px] text-[#475373]">Loading the profile…</p>}
        {status === 'error' && <p className="m-0 rounded-[14px] bg-white px-5 py-4 text-[15px] text-[#475373]">{state.error}</p>}

        {status === 'ready' && (
          <>
            <section className="flex flex-col gap-4 rounded-[18px] border border-[#E1E5F2] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <span aria-hidden="true" className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E8EEFF] text-[28px] font-bold text-[#0167F6]">
                  {profile.profilePic ? <img src={profile.profilePic} alt="" className="size-full object-cover" /> : (profile.name || '?').charAt(0).toUpperCase()}
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <h1 className="m-0 break-words text-[24px] font-bold leading-tight text-[#0E1B3D]">{profile.name}</h1>
                  <span className="text-[14px] font-semibold text-[#0167F6]">@{profile.username}</span>
                  {education && (education.degree || education.institute) && (
                    <span className="inline-flex items-center gap-1.5 text-[14.5px] text-[#1B2B55]">
                      <GraduationCap aria-hidden="true" className="size-4" />
                      {[education.degree, education.institute].filter(Boolean).join(', ')}
                    </span>
                  )}
                </span>
              </div>
              <ProfileBadges badges={profile.badges} />
              {profile.bio && <p className="m-0 whitespace-pre-line break-words text-[15px] text-[#1B2B55]">{profile.bio}</p>}
            </section>

            <section aria-labelledby="verified-skills" className="flex flex-col gap-3 rounded-[18px] border border-[#E1E5F2] bg-white p-6 sm:p-8">
              <h2 id="verified-skills" className="m-0 inline-flex items-center gap-2 text-[18px] font-bold text-[#0E1B3D]">
                <BadgeCheck aria-hidden="true" className="size-5 text-[#0167F6]" /> Skills verified by AlignGrad tests
              </h2>
              {profile.verifiedSkills.length === 0 ? (
                <p className="m-0 text-[14.5px] text-[#475373]">No skill tests passed yet.</p>
              ) : (
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {profile.verifiedSkills.map((skill) => (
                    <li key={skill.name} className="flex items-center gap-3">
                      <span className="w-[130px] shrink-0 break-words font-semibold text-[#0E1B3D]">{skill.name}</span>
                      <span aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-[#E8EEFF]">
                        <span className="block h-full rounded-full bg-[#0167F6]" style={{ width: `${Math.min(100, skill.score * 10)}%` }} />
                      </span>
                      <span className="w-12 shrink-0 text-right font-bold tabular-nums text-[#0E1B3D]">{skill.score}/10</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="m-0 text-[13px] text-[#475373]">Scores come from timed AlignGrad skill tests. 7/10 or more counts as verified.</p>
            </section>

            {projects.length > 0 && (
              <PublicSection id="public-projects" icon={FolderGit2} title="Projects">
                {projects.map((project, index) => {
                  const codeHref = safeHref(project.codeUrl);
                  const liveHref = safeHref(project.hostedUrl);
                  const meta = [project.role, monthRange(project.startDate, project.endDate, project.currentlyWorking)].filter(Boolean).join(' · ');
                  return (
                    <div key={index} className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0">
                      <div>
                        <h3 className="m-0 text-[15.5px] font-bold text-[#0E1B3D]">{project.title}</h3>
                        {meta && <p className="m-0 mt-0.5 text-[13.5px] text-[#475373]">{meta}</p>}
                      </div>
                      <BulletDescription text={project.description} />
                      {project.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.skills.map((skill) => (
                            <span key={skill} className="rounded-[6px] bg-[#EFE8FB] px-2 py-0.5 text-[12.5px] font-semibold text-[#5B3FB0]">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                      {(codeHref || liveHref) && (
                        <div className="mt-1 flex flex-wrap gap-4">
                          {codeHref && (
                            <a href={codeHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0167F6] hover:underline">
                              <Code2 aria-hidden="true" className="size-3.5" /> Code
                            </a>
                          )}
                          {liveHref && (
                            <a href={liveHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0167F6] hover:underline">
                              <ExternalLink aria-hidden="true" className="size-3.5" /> Live
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </PublicSection>
            )}

            {experience.length > 0 && (
              <PublicSection id="public-experience" icon={Briefcase} title="Experience">
                {experience.map((exp, index) => {
                  const heading = [exp.designation, exp.companyName].filter(Boolean).join(' · ');
                  const meta = [
                    experienceTypeLabel(exp.expType),
                    monthRange(exp.startDate, exp.endDate, exp.currentlyWorking),
                    exp.location,
                    exp.domain
                  ].filter(Boolean).join(' · ');
                  return (
                    <div key={index} className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="m-0 text-[15.5px] font-bold text-[#0E1B3D]">{heading}</h3>
                        {exp.expType === 'Gig' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F5EE] px-2.5 py-0.5 text-[12px] font-bold text-[#0B5E41]">
                            Verified gig
                          </span>
                        )}
                      </div>
                      {meta && <p className="m-0 text-[13.5px] text-[#475373]">{meta}</p>}
                      <BulletDescription text={exp.description} />
                    </div>
                  );
                })}
              </PublicSection>
            )}

            {generalCerts.length > 0 && (
              <PublicSection id="public-certificates" icon={Award} title="Certificates">
                <CertificateList items={generalCerts} />
              </PublicSection>
            )}

            {institutionCerts.length > 0 && (
              <PublicSection
                id="public-institution-certificates"
                icon={Building2}
                title="Institution Certificates"
                subtitle="Certificates from AlignGrad tie-up institutions"
              >
                <CertificateList items={institutionCerts} isInstitution />
              </PublicSection>
            )}

            <a href={signUp} className="self-center rounded-[10px] bg-[#0167F6] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0052C8]">
              Get your own skills verified on AlignGrad
            </a>
          </>
        )}
      </div>
    </main>
  );
}
