import HistoryCard from "./HistoryCard";

export default function HistoryList({
    resumes,
    onView,
}) {

    return (
        <div className="grid gap-6">

            {resumes.map((resume) => (
                <HistoryCard
                    key={resume.id}
                    resume={resume}
                    onView={onView}
                />
            ))}

        </div>
    );

}