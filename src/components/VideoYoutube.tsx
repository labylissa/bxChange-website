/**
 * Une vidéo YouTube intégrée, en 16:9.
 *
 * Domaine « nocookie » : aucun témoin n'est posé tant que le visiteur ne lance
 * pas la lecture. `loading="lazy"` : la vidéo ne coûte rien à qui ne descend
 * pas jusqu'à elle.
 */
export function VideoYoutube({ id, titre }: { id: string; titre: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-ink-100 bg-navy-900 shadow-card-hover">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={titre}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
