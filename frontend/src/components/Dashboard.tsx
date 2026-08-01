import type { ReactNode } from "react";
import "../styles/global.css";

type Props={
    children:ReactNode;
}

function Dashboard({children}:Props){

    return(

        <div className="dashboard">

            <div className="header">

                <h1>VisionInspect AI</h1>

                <p>
                AI Powered Image Analysis Platform
                </p>

            </div>

            {children}

        </div>

    )

}
<p>{result.caption}</p>
export default Dashboard;