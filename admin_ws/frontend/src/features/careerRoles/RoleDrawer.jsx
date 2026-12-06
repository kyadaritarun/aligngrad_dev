import { Eye, EyeOff, ListChecks, Pencil, Sparkles, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Drawer from '../../components/ui/Drawer.jsx';
import DrawerNav from '../../components/ui/DrawerNav.jsx';
import { Panel, PanelBody, PanelHeader } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import { MAX_SKILLS } from '../../utils/careerRoles.js';
import { plural } from '../../utils/format.js';
import RoleForm from './RoleForm.jsx';

/**
 * Slide-over drawer for creating, inspecting, or editing a career role.
 * Editing and creating lock backdrop clicks so unsaved changes aren't lost accidentally.
 */
export default function RoleDrawer({
  mode,
  role,
  skillNames,
  position,
  total,
  busyAction,
  actionError,
  onPrev,
  onNext,
  onModeChange,
  onClose,
  onCreate,
  onUpdate,
  onToggleVisibility,
  onDelete
}) {
  if (mode === 'create') {
    return (
      <Drawer
        title="Add career role"
        subtitle="Use suggested skill names where possible so they match skill tests and job requirements."
        closeOnBackdrop={false}
        onClose={onClose}
      >
        <RoleForm
          initial={null}
          skillNames={skillNames}
          submitLabel="Add role"
          onCancel={onClose}
          onSubmit={onCreate}
        />
      </Drawer>
    );
  }

  if (!role) return null;

  if (mode === 'edit') {
    return (
      <Drawer
        title={`Edit “${role.title}”`}
        subtitle="Changes apply immediately on the candidate career goal page."
        scrollKey={`edit-${role.id}`}
        closeOnBackdrop={false}
        onClose={onClose}
      >
        <RoleForm
          key={role.id}
          initial={role}
          skillNames={skillNames}
          submitLabel="Save changes"
          onCancel={() => onModeChange('view')}
          onSubmit={(changes) => onUpdate(role.id, changes)}
        />
      </Drawer>
    );
  }

  const dayLines = role.dayInRole || [];
  const skills = role.skills || [];

  return (
    <Drawer
      title={role.title}
      subtitle={role.summary}
      scrollKey={role.id}
      onClose={onClose}
      footer={
        total > 1 ? (
          <DrawerNav
            noun="role"
            label={role.title}
            position={position}
            total={total}
            onPrev={onPrev}
            onNext={onNext}
          />
        ) : null
      }
    >
      <div className="flex flex-col gap-4">
        <Panel>
          <PanelBody className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Pill tone={role.active ? 'ok' : 'neutral'}>
                {role.active ? 'Shown to candidates' : 'Hidden from candidates'}
              </Pill>
              <span className="text-xs text-muted">
                {plural(skills.length, 'skill')} · {plural(dayLines.length, 'responsibility', 'responsibilities')}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button size="sm" icon={Pencil} onClick={() => onModeChange('edit')}>Edit</Button>
              <Button
                size="sm"
                icon={role.active ? EyeOff : Eye}
                loading={busyAction === `toggle:${role.id}`}
                onClick={() => onToggleVisibility(role)}
              >
                {role.active ? 'Hide' : 'Show'}
              </Button>
              <Button
                size="sm"
                variant="danger"
                icon={Trash2}
                loading={busyAction === `delete:${role.id}`}
                onClick={() => onDelete(role)}
              >
                Delete
              </Button>
            </div>
          </PanelBody>
        </Panel>

        {actionError && (
          <p role="alert" className="rounded-lg border border-bad/30 bg-bad-soft px-3 py-2 text-sm font-medium text-bad">
            {actionError}
          </p>
        )}

        <Panel>
          <PanelHeader
            title="A day in the role"
            icon={ListChecks}
            subtitle={`${plural(dayLines.length, 'key responsibility', 'key responsibilities')} shown to candidates`}
          />
          <PanelBody>
            {dayLines.length === 0 ? (
              <p className="text-sm text-muted">No responsibilities added.</p>
            ) : (
              <ol className="divide-y divide-line">
                {dayLines.map((line, index) => (
                  <li key={index} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-subtle text-[11px] font-bold tabular-nums text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-relaxed text-ink">{line}</span>
                  </li>
                ))}
              </ol>
            )}
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader
            title="Mapped skills"
            icon={Sparkles}
            subtitle={`${skills.length} of ${MAX_SKILLS} skills added to candidate profiles when picked`}
          />
          <PanelBody>
            {skills.length === 0 ? (
              <p className="text-sm text-muted">No skills mapped.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {skills.map((name) => (
                  <li key={name}>
                    <Pill tone="accent" className="px-3 py-1 text-[13px]">{name}</Pill>
                  </li>
                ))}
              </ul>
            )}
          </PanelBody>
        </Panel>
      </div>
    </Drawer>
  );
}
