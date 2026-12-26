/** YouTube embed in privacy-enhanced mode (no cookies until the visitor presses play). */
export default function Video({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative my-6 aspect-video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={`${title} (video)`}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 h-full w-full rounded-xl border-0"
      />
    </div>
  );
}
