const VIDEO_ID = /^[a-zA-Z0-9_-]{11}$/;

export function getYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/')[1];
      return id && VIDEO_ID.test(id) ? id : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const id =
        parsed.searchParams.get('v') ??
        parsed.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
      return id && VIDEO_ID.test(id) ? id : null;
    }

    return null;
  } catch {
    return null;
  }
}

export function getYouTubePlaylistId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host !== 'youtube.com' && host !== 'm.youtube.com' && host !== 'music.youtube.com') return null;
    const id = parsed.searchParams.get('list');
    return id && /^[A-Za-z0-9_-]+$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnail(url: string): string | null {
  const id = getYouTubeVideoId(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

export function getPlaylistThumbnail(firstVideoId?: string | null): string | null {
  if (!firstVideoId || !VIDEO_ID.test(firstVideoId)) return null;
  return `https://i.ytimg.com/vi/${firstVideoId}/hqdefault.jpg`;
}
