export default function ResumeStatus() {
  return (
    <div className="mb-6 rounded-xl border border-slate-700 bg-slate-800 p-4">

      <p className="text-sm text-slate-400">
        Resume Uploaded
      </p>

      <div className="mt-2 flex items-center justify-between">

        <span className="font-medium text-white">
          Python_Developer_Resume.pdf
        </span>

        <span className="text-green-400">
          ✔
        </span>

      </div>

    </div>
  );
}