import { useId } from 'react';
import { BadgeCheck, BriefcaseBusiness, ShieldCheck } from 'lucide-react';

// The badges a candidate's profile has earned, as the server works them out
// (backend modules/students/profileBadges.js → `badges` on the profile):
//   completeProfile: the profile is 100% complete;
//   verifiedSkills:  every skill with an AlignGrad test was passed at 7/10 (70%) or more;
//   hiredOnAlignGrad: a company marked one of their applications hired.
// Shown on the candidate's own profile and wherever recruiters see the profile. Each badge
// explains itself on hover, and on keyboard focus or a tap.
const BADGES = [
  {
    key: 'completeProfile',
    label: 'Complete Profile',
    icon: BadgeCheck,
    tip: 'Every part of this profile is filled in: it’s 100% complete.',
    tone: 'border-[#A7DCC4] bg-[#E3F5EE] text-[#0B5E41]'
  },
  {
    key: 'verifiedSkills',
    label: 'Verified Skills',
    icon: ShieldCheck,
    tip: 'Every skill that has an AlignGrad test was passed with 7/10 (70%) or more.',
    tone: 'border-[#BFCDF5] bg-[#E8EEFF] text-[#0B3FA8]'
  },
  {
    key: 'hiredOnAlignGrad',
    label: 'Hired on AlignGrad',
    icon: BriefcaseBusiness,
    tip: 'A company on AlignGrad marked this candidate as hired.',
    tone: 'border-[#E4D3F7] bg-[#F4ECFD] text-[#5B2AA6]'
  }
];

function Badge({ badge }) {
  const tipId = useId();
  const Icon = badge.icon;
  return (
    <li className="group relative">
      <span
        tabIndex={0}
        aria-describedby={tipId}
        className={`inline-flex cursor-default items-center gap-1 rounded-full border px-2.5 py-1 text-[12.5px] font-semibold leading-none ${badge.tone} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3FA8]`}
      >
        <Icon aria-hidden="true" className="size-3.5" />
        {badge.label}
      </span>
      <span
        role="tooltip"
        id={tipId}
        className="pointer-events-none invisible absolute left-0 top-full z-30 mt-1.5 w-60 rounded-[8px] bg-[#111827] px-3 py-2 text-[12.5px] font-medium leading-snug text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        {badge.tip}
      </span>
    </li>
  );
}

/** The earned badges as small pills; nothing when none are earned. */
export default function ProfileBadges({ badges, className = '' }) {
  const earned = BADGES.filter((badge) => badges?.[badge.key]);
  if (earned.length === 0) return null;
  return (
    <ul aria-label="Profile badges" className={`m-0 flex list-none flex-wrap gap-1.5 p-0 ${className}`}>
      {earned.map((badge) => (
        <Badge key={badge.key} badge={badge} />
      ))}
    </ul>
  );
}
