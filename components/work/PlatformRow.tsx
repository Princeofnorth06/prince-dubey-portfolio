export function PlatformRow({ platforms }: { platforms: string[] }) {
  if (platforms.length === 0) return null;

  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Platforms">
      {platforms.map((platform) => (
        <li key={platform} className="chip">
          {platform}
        </li>
      ))}
    </ul>
  );
}
