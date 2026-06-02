import { Header } from "../component/header"
import { Footer } from "../component/footer"
export const SelectedItem=()=>{
    return (<>
    <Header/>
    <div className="item-container">
        This is a selected item
    </div>
    <Footer/>
    </>
    )
}
