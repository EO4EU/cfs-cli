import React from 'react';
import { Row, Col, ConfigProvider } from 'antd';
import logo from './logo.svg';
import Login from './components/Login';

function App() {
  return (
      <ConfigProvider
          theme={{
              "token": {
                  "colorPrimary": "#418cc0",
                  "fontSize": 14,
                  "borderRadius": 11
              }
          }}
      >
          {/*<div style={{ position: 'relative'}}>*/}
          {/*  <div style={{ zIndex: 1000, position: 'absolute' }}>*/}
          {/*       <Row justify="center" align="middle" style={{ height: 950, background: '#fdfdfd' }}>*/}
          {/*          <Col span={6} >*/}
          {/*              <Login />*/}
          {/*          </Col>*/}
          {/*      </Row>*/}
          {/*    </div>*/}
          {/*    <div style={{ zIndex: 0, position: 'absolute'}}>*/}
          {/*      <img src={logo} alt="logo" />*/}
          {/*    </div>*/}
          {/* </div>*/}
          

            <div style={{position: 'relative' }}>
              <Row justify="end" align="bottom" style={{ height: 900, position: 'absolute', width: '100%'}}>
                  <Col span={6}><img src={logo} alt="logo" /></Col>
             </Row>

            <Row justify="center" align="middle" style={{ height: 950, background: '#fdfdfd', zIndex: 10}}>
                <Col span={6} >
                    <Login />
                </Col>
            </Row>

           </div>
    </ConfigProvider>
    );
}

export default App;
