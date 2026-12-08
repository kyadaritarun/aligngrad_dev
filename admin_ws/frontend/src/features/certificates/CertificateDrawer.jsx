import { useEffect, useState } from 'react';
import { Award, Building2, CircleCheck, CircleX, Download, FileText, ShieldCheck, User } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import SafeLink from '../../components/SafeLink.jsx';
import Button from '../../components/ui/Button.jsx';
import DetailList from '../../components/ui/DetailList.jsx';
import Drawer from '../../components/ui/Drawer.jsx';
import DrawerNav from '../../components/ui/DrawerNav.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel, PanelBody, PanelHeader } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import { formatDateTime } from '../../utils/format.js';
import { rejectionReasonProblem } from '../../utils/verification.js';

const STATUS_META = {
  PENDING: { label: 'Pending review', tone: 'warn' },
  APPROVED: { label: 'Verified Institution Student', tone: 'ok' },
  REJECTED: { label: 'Rejected', tone: 'bad' }
};

function safeAttachment(value) {
  const str = String(value || '').trim();
  const match = /^data:(application\/pdf|image\/(png|jpeg|jpg|webp));base64,/.exec(str);
  if (!match) return null;
  const mime = match[1];
  return {
    dataUrl: str,
    isImage: mime.startsWith('image/'),
    isPdf: mime === 'application/pdf',
    ext: mime.includes('pdf') ? 'pdf' : mime.includes('png') ? 'png' : 'jpg'
  };
}

export default function CertificateDrawer({ item, position, total, onPrev, onNext, onClose, onUpdated }) {
  const [showReject, setShowReject] = useState(false);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setShowReject(false);
    setReason('');
    setFeedback(null);
  }, [item?.id]);

  if (!item) return null;

  const meta = STATUS_META[item.verificationStatus] || STATUS_META.PENDING;
  const file = safeAttachment(item.attachment);
  const canApprove = item.verificationStatus !== 'APPROVED';
  const canReject = item.verificationStatus !== 'REJECTED';

  const decide = async (decision) => {
    if (decision === 'REJECT') {
      const problem = rejectionReasonProblem(reason);
      if (problem) {
        setFeedback({ tone: 'error', message: problem.replace('recruiter', 'student') });
        return;
      }
    }

    setSubmitting(decision);
    setFeedback(null);
    try {
      const res = await adminApi.reviewInstitutionCertificate(
        item.studentId,
        item.certIndex,
        decision,
        decision === 'REJECT' ? reason.trim() : undefined
      );
      onUpdated(res.item);
      setShowReject(false);
      setReason('');
      const outcome = decision === 'APPROVE' ? 'approved as Verified Institution Student' : 'rejected';
      setFeedback(
        res.emailSent
          ? { tone: 'success', message: `Certificate ${outcome}. Email sent to ${res.item.studentEmail}.` }
          : {
              tone: 'warning',
              message: `Certificate ${outcome}, but the email failed (${res.emailError || 'SMTP error'}). Contact ${res.item.studentEmail || 'the student'} manually.`
            }
      );
    } catch (err) {
      setFeedback({ tone: 'error', message: err.message });
    }
    setSubmitting(null);
  };

  return (
    <Drawer
      title={item.title}
      subtitle={`${item.institutionName} · ${item.studentName}`}
      scrollKey={item.id}
      closeOnBackdrop={!showReject}
      onClose={onClose}
      footer={
        <DrawerNav
          noun="certificate"
          label={item.title}
          position={position}
          total={total}
          onPrev={onPrev}
          onNext={onNext}
        />
      }
    >
      <div className="space-y-4">
        <Panel>
          <PanelHeader
            icon={ShieldCheck}
            title="Verification decision"
            subtitle="Approve to mark as Verified Institution Student & email the candidate."
            action={<Pill tone={meta.tone}>{meta.label}</Pill>}
          />
          <PanelBody className="space-y-4">
            {item.verificationStatus === 'REJECTED' && item.verificationNote && (
              <Notice tone="error">
                <span className="block text-xs font-bold uppercase tracking-wide">Rejection reason sent</span>
                <span className="mt-1 block whitespace-pre-line font-normal">{item.verificationNote}</span>
              </Notice>
            )}

            {item.verificationReviewedAt && (
              <div className="text-xs text-muted">
                Last reviewed {formatDateTime(item.verificationReviewedAt)}
                {item.verificationReviewedBy ? ` by ${item.verificationReviewedBy}` : ''}
              </div>
            )}

            {feedback && <Notice tone={feedback.tone}>{feedback.message}</Notice>}

            <div className="flex flex-wrap gap-2">
              {canApprove && (
                <Button
                  variant="primary"
                  icon={CircleCheck}
                  loading={submitting === 'APPROVE'}
                  disabled={Boolean(submitting)}
                  onClick={() => decide('APPROVE')}
                >
                  Approve (Verified Institution Student)
                </Button>
              )}
              {canReject && !showReject && (
                <Button
                  variant="danger"
                  icon={CircleX}
                  disabled={Boolean(submitting)}
                  onClick={() => {
                    setShowReject(true);
                    setFeedback(null);
                  }}
                >
                  Reject
                </Button>
              )}
            </div>

            {showReject && (
              <div className="space-y-3 rounded-xl border border-line bg-subtle/40 p-3.5">
                <Field label="Reason for rejection" required hint="Sent to the student by email">
                  <textarea
                    rows={3}
                    className={`${inputClass} min-h-20 py-2 leading-relaxed`}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="e.g. Certificate image is blurry or institution seal is missing."
                  />
                </Field>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="danger"
                    icon={CircleX}
                    loading={submitting === 'REJECT'}
                    disabled={Boolean(submitting)}
                    onClick={() => decide('REJECT')}
                  >
                    Confirm reject &amp; email student
                  </Button>
                  <Button disabled={Boolean(submitting)} onClick={() => setShowReject(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader icon={User} title="Candidate details" />
          <PanelBody>
            <DetailList
              items={[
                ['Student name', item.studentName],
                ['Candidate ID', item.studentRegNo],
                ['Email', item.studentEmail],
                ['Phone', item.studentPhone]
              ]}
            />
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader icon={Building2} title="Institution & certificate details" />
          <PanelBody className="space-y-4">
            <DetailList
              items={[
                ['Institution name', item.institutionName, { wide: true }],
                ['Certificate title', item.title],
                ['Issued on', item.startDate],
                ['Certificate ID', item.certNumber]
              ]}
            />
            {item.description && (
              <div className="text-[13px] text-ink-2">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">Description</div>
                <p className="whitespace-pre-line">{item.description}</p>
              </div>
            )}
            {item.link && (
              <div className="text-[13px]">
                <SafeLink href={item.link}>Open verification link</SafeLink>
              </div>
            )}
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader
            icon={Award}
            title="Uploaded certificate file"
            action={
              file && (
                <a
                  href={file.dataUrl}
                  download={`${(item.title || 'certificate').replace(/[^\w-]+/g, '_')}.${file.ext}`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-panel px-2.5 text-[13px] font-semibold text-ink hover:bg-subtle"
                >
                  <Download className="size-3.5" aria-hidden="true" /> Download
                </a>
              )
            }
          />
          <PanelBody>
            {!file ? (
              <div className="flex items-center gap-2 text-xs text-muted">
                <FileText className="size-4" aria-hidden="true" />
                <span>No file uploaded (student provided details/link only).</span>
              </div>
            ) : file.isImage ? (
              <img
                src={file.dataUrl}
                alt={item.title}
                className="max-h-96 w-full rounded-lg border border-line object-contain bg-canvas"
              />
            ) : (
              <iframe
                title={item.title}
                src={file.dataUrl}
                className="h-96 w-full rounded-lg border border-line bg-canvas"
              />
            )}
          </PanelBody>
        </Panel>
      </div>
    </Drawer>
  );
}
