import { profile } from '../data/content';

/** Cut-out photo that pops out of an arch, with two info tags. */
export function Portrait() {
  return (
    <div className="hero-photo">
      <div className="photo-frame">
        <span className="photo-code" aria-hidden="true">
          {'</>'}
        </span>
        <img src={profile.photo} alt={profile.photoAlt} width={560} height={700} />
      </div>
      <div className="photo-tag tag-a">
        <i aria-hidden="true" />
        {profile.location}
      </div>
      <div className="photo-tag tag-b">
        Now at <b>{profile.currentCompany}</b>
      </div>
    </div>
  );
}
