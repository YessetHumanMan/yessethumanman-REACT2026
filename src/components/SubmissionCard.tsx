import type { ProfileSubmission } from '../types';

type SubmissionCardProps = {
  submission: ProfileSubmission;
  highlighted: boolean;
};

export function SubmissionCard({ submission, highlighted }: SubmissionCardProps) {
  return (
    <article className={highlighted ? 'submission-card highlighted' : 'submission-card'}>
      <img src={submission.imageBase64} alt={`${submission.name} profile`} />
      <div>
        <span className="source">{submission.source}</span>
        <h3>{submission.name}</h3>
        <p>{submission.age} years old · {submission.gender}</p>
        <p>{submission.email}</p>
        <p>Country: {submission.country}</p>
      </div>
    </article>
  );
}
