export default function ProfileCard({ profile }) {
  return (
    <div className="profile-card">
      <img src={profile.avatar} />

      <h2>{profile.name}</h2>

      <p>{profile.bio}</p>

      <p>Followers: {profile.followers}</p>
      <p>{profile.followers > 1000 ? "Popular" : ""}</p>
    </div>
  );
}
