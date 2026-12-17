export default function Scoreboard({candidates,onReset}){
    const totalVotes=candidates.reduce((sum,c)=>sum+c.votes,0);
    const maxVotes=Math.max(...candidates.map((c)=>c.votes));
    const leaders=
    totalVotes>0? candidates.filter((c)=>c.votes===maxVotes):[];
    return(
        <section className="scoreboard">
            <p>סה"כ קולות:{totalVotes}</p>
            {leaders.length> 0 &&(
                <p>מובילות:{leaders.map((l)=>l.name).join(", ")}</p>
            )}
            <button onClick={onReset}>איפוס</button>
            </section>
    );
}