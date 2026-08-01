import type { ReactNode } from "react";

type Props={
title:string;
children:ReactNode;
}

function ResultCard({title,children}:Props){

return(

<div className="card">

<h2>{title}</h2>

{children}

</div>

)

}

export default ResultCard;