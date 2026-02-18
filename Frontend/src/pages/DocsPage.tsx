import { FunctionComponent } from 'react';
import Content from '../components/docs/DocsPage';
import '../styles/global.css';
const profilePage: FunctionComponent = () => {
    return (
        <div className="pageWrapper">
            {/*<Header/>*/}
            <div className="contentWrapper">
                <Content/>
            </div>
            {/*<Footer/>*/}
        </div>
    );
};

export default profilePage;
