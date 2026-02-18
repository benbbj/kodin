import { FunctionComponent } from 'react';
import Content from '../components/verification/loginForm';
import Footer from '../components/footer/footer';
import '../styles/global.css';

const Login: FunctionComponent = () => {


  return (
      <div className="pageWrapper">
          <div className="contentWrapper">
            <Content/>
          </div>
          <Footer/>
      </div>)
};

export default Login;
