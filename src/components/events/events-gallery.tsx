import type { Ref, SyntheticEvent, MouseEvent } from "react";
import Image from "next/image";
import { EVENT_PHOTOS } from "./events-media";

function pauseVideos(event: SyntheticEvent<HTMLDialogElement>) {
  for (const video of Array.from(event.currentTarget.querySelectorAll("video"))) {
    video.pause();
  }
}

// A click on the dialog element itself (not its content) is a click on the backdrop.
function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) {
    event.currentTarget.close();
  }
}

export function EventsGallery({ ref, open, onClose }: { ref: Ref<HTMLDialogElement>; open: boolean; onClose: () => void }) {
  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    pauseVideos(event);
    onClose();
  }

  return (
    <dialog ref={ref} aria-labelledby="events-gallery-title" className="events-gallery" onClose={handleClose} onClick={closeOnBackdrop}>
      <div className="events-gallery-header">
        <h2 id="events-gallery-title" className="events-gallery-title">Eventos</h2>
        <form method="dialog">
          <button type="submit" aria-label="Cerrar galería" className="events-gallery-close">×</button>
        </form>
      </div>
      {open ? (
        <ul className="events-gallery-grid">
          {EVENT_PHOTOS.map((media, index) => (
            <li key={index} className="events-gallery-item">
              <div className="events-gallery-photo">
                {media.kind === "image" ? (
                  <Image src={media.src} alt={media.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" className="events-photo" style={{ objectPosition: media.position }} />
                ) : (
                  <video src={media.src} poster={media.poster} aria-label={media.alt} controls playsInline preload="metadata" className="events-photo" style={{ objectPosition: media.position }} />
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </dialog>
  );
}
