import { useContext } from "react";
import { ReportsContext } from "../context/ReportsContext";


function RecentReports() {
    const {
        reports,
    } = useContext(ReportsContext);
    return (

        <>
           
            {[...reports].sort(
                (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            ).slice(0, 5).map((report) => (

                <article key={report.id}>
                    <h2 >
                        {report.title}
                    </h2>

                    <p >
                        {report.description}
                    </p>

                    <p >
                        {report.category}
                    </p>

                    <p >
                        {report.location}
                    </p>
                    <p >
                        {report.status}
                    </p>
                    <p >
                        {report.createdAt}
                    </p>
                </article>




            ))}


        </>

    );
}

export default RecentReports;
