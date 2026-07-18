export default function CameraView({ videoRef }) {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">

            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-[420px] w-full rounded-xl bg-black object-cover"
            />

        </div>

    );

}