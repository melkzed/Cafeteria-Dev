const steamLines = Array.from({ length: 12 }, (_, index) => index);

export default function Steam() {
  return (
    <div className="steam-container" aria-hidden="true">
      {steamLines.map((steamIndex) => (
        <div className={`steam steam-${steamIndex + 1}`} key={steamIndex} />
      ))}
    </div>
  );
}
