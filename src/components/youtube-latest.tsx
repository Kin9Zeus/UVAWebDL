import { getLatestVideos, getLatestVideosByHandle } from "@/lib/youtube";

export default async function YouTubeLatest({ handle = (process.env["YOUTUBE_CHANNEL_HANDLE"] as string) || "@uvarq", max = 4 }: { handle?: string; max?: number }) {
  const hasAPI = !!process.env["YOUTUBE_API_KEY"];
  const channelId = process.env["YOUTUBE_CHANNEL_ID"] as string | undefined;
  const FALLBACK_VIDEOS: { id: string; title: string }[] = [
    { id: "QuLbxdf6ty4", title: "¡Creando Empresa y También Concursando!" },
    { id: "p44hGFi7oGQ", title: "Diplomado en Gerencia de Proyectos, Costos y Honorarios" },
    { id: "JQiyOUV51wE", title: "Historia detrás de UVA" },
    { id: "OenzI24XI2M", title: "Aprende a vender siendo arquitecto" },
  ];
  let videos: { id: string; title: string }[] = [];
  if (hasAPI) {
    try {
      if (channelId) {
        videos = await getLatestVideos(channelId, max);
      } else {
        videos = await getLatestVideosByHandle(handle, max);
      }
    } catch {
      videos = [];
    }
  }

  const toRender = videos.length > 0 ? videos.slice(0, max) : FALLBACK_VIDEOS.slice(0, max);

  return (
    <div className="st-yt">
      <p className="st-yt__lab">Últimos videos de YouTube</p>
      <div className="st-yt__grid">
        {toRender.map((v) => (
          <div key={v.id} className="st-yt__v">
            <iframe
              src={`https://www.youtube.com/embed/${v.id}`}
              title={v.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
