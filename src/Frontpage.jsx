import Banner from "./Banner"
import Intro from "./Intro"
import EventSummary from "./EventSummary"

//Etusivu
function Frontpage(props) {

    const {setteri, tapahtumat, formatDate} = props
    return (
        <>
        <div className="container">
            <Banner />
            <Intro />
            <EventSummary setteri={setteri} tapahtumat={tapahtumat} formatDate={formatDate} />
        </div>
        </>
    )
}

export default Frontpage