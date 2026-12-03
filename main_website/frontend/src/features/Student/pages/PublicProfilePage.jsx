import { useEffect, useState } from 'react';
import { BadgeCheck, GraduationCap } from 'lucide-react';
import { apiFetch, userMessage } from '../../../services/apiClient';
import { CANDIDATE_URL } from '../../../config';
import ProfileBadges from '../../../components/ProfileBadges';

const NOT_AVAILABLE = 'This profile isn’t available. The student may have turned sharing off.';

/**
 * /u/<username>: a student's shareable verified profile (sheet case 9), public. Only what the
 * server sends for it (GET /student/public/:username): name, photo, latest education, bio,
 * badges and the skills they passed an AlignGrad test in. Ends with a sign-up link, so each
 * share also introduces AlignGrad.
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

            <a href={signUp} className="self-center rounded-[10px] bg-[#0167F6] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0052C8]">
              Get your own skills verified on AlignGrad
            </a>
          </>
        )}
      </div>
    </main>
  );
}
